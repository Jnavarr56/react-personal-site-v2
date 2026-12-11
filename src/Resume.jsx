import { useEffect, useRef, useState } from 'react'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import { Icon } from './Icons.jsx'
import './resume.css'

const pdfUrl = '/resume/jorge-navarro.pdf'

const labels = {
  en: {
    heading: 'Résumé', format: 'PDF in English', download: 'Download PDF',
    open: 'Open PDF in a new tab', preview: 'Preview résumé', loading: 'Loading résumé…',
    error: 'The preview couldn’t load. You can still open or download the PDF.',
    page: (current, total) => `Page ${current} of ${total}`,
    previous: 'Previous page', next: 'Next page', text: 'Read as text', paper: 'Page view',
  },
  es: {
    heading: 'Currículum', format: 'PDF en inglés', download: 'Descargar PDF',
    open: 'Abrir el PDF en otra pestaña', preview: 'Ver currículum', loading: 'Cargando el currículum…',
    error: 'No se pudo cargar la vista previa. Puedes abrir o descargar el PDF.',
    page: (current, total) => `Página ${current} de ${total}`,
    previous: 'Página anterior', next: 'Página siguiente', text: 'Leer como texto', paper: 'Ver página',
  },
}

function ResumePage({ pdf, number, textMode, strings }) {
  const canvas = useRef(null)
  const [text, setText] = useState('')
  const [state, setState] = useState('loading')

  useEffect(() => {
    let active = true
    let painting
    async function render() {
      const page = await pdf.getPage(number)
      if (!active) return
      const viewport = page.getViewport({ scale: 2 })
      canvas.current.width = Math.ceil(viewport.width)
      canvas.current.height = Math.ceil(viewport.height)
      painting = page.render({ canvas: canvas.current, viewport })
      const [content] = await Promise.all([page.getTextContent(), painting.promise])
      if (!active) return
      setText(content.items.map(item => (item.str ?? '') + (item.hasEOL ? '\n' : '')).join(''))
      setState('ready')
    }
    render().catch(() => { if (active) setState('error') })
    return () => {
      active = false
      painting?.cancel()
    }
  }, [pdf, number])

  return <>
    {state !== 'ready' && <p className="resume-status" role="status">{strings[state]}</p>}
    <canvas ref={canvas} aria-hidden="true" hidden={textMode || state !== 'ready'} />
    {state === 'ready' && <div lang="en" className={textMode ? 'resume-text' : 'resume-sr-text'}>{text}</div>}
  </>
}

export default function Resume({ lang }) {
  const strings = labels[lang]
  const section = useRef(null)
  const [active, setActive] = useState(false)
  const [pdf, setPdf] = useState(null)
  const [failed, setFailed] = useState(false)
  const [page, setPage] = useState(1)
  const [textMode, setTextMode] = useState(false)

  useEffect(() => {
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setActive(true)
      observer.disconnect()
    }, { rootMargin: '200px' })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    let cancelled = false
    let task
    async function load() {
      const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist/legacy/build/pdf.mjs')
      if (cancelled) return
      GlobalWorkerOptions.workerSrc = workerUrl
      task = getDocument({ url: pdfUrl })
      const document = await task.promise
      if (!cancelled) setPdf(document)
    }
    load().catch(() => { if (!cancelled) setFailed(true) })
    return () => {
      cancelled = true
      task?.destroy()
    }
  }, [active])

  return <section ref={section} id="resume" className="resume light-section" aria-labelledby="resume-heading" tabIndex="-1">
    <div className="wrap resume-grid">
      <div className="resume-intro">
        <h2 className="section-heading" id="resume-heading">{strings.heading}<span className="period" aria-hidden="true">.</span></h2>
        <p className="mono resume-format">{strings.format}</p>
        <div className="resume-links">
          <a className="button resume-download" href={pdfUrl} download="Jorge Navarro - Resume.pdf">{strings.download}<Icon name="down" size={16} /></a>
          <a className="text-link" href={pdfUrl} target="_blank" rel="noreferrer">{strings.open}<Icon name="upRight" size={15} /></a>
        </div>
      </div>
      <div className="resume-reader">
        <div className="resume-toolbar">
          <div className="resume-pager">
            <button type="button" disabled={!pdf || page === 1} onClick={() => setPage(page - 1)} aria-label={strings.previous}><span className="resume-back"><Icon name="right" size={16} /></span></button>
            <span className="mono" aria-live="polite">{pdf ? strings.page(page, pdf.numPages) : 'PDF'}</span>
            <button type="button" disabled={!pdf || page >= pdf.numPages} onClick={() => setPage(page + 1)} aria-label={strings.next}><Icon name="right" size={16} /></button>
          </div>
          <button type="button" className="resume-toggle" disabled={!pdf} onClick={() => setTextMode(!textMode)}>{textMode ? strings.paper : strings.text}</button>
        </div>
        <div className="resume-sheet" tabIndex={textMode ? 0 : undefined}>
          {pdf ? <ResumePage key={page} pdf={pdf} number={page} textMode={textMode} strings={strings} /> :
            <div className="resume-status" role="status">{failed ? strings.error : active ? strings.loading :
              <button className="text-link" type="button" onClick={() => setActive(true)}>{strings.preview}<Icon name="right" size={15} /></button>}</div>}
        </div>
      </div>
    </div>
  </section>
}
