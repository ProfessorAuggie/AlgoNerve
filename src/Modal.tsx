import { useLayoutEffect, useRef, type ReactNode } from 'react'

export function Modal({ title, children, className = '', close }: {
  title: string, children: ReactNode, className?: string, close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = ref.current!
    element.showModal()
    element.querySelector<HTMLInputElement>('[data-initial-focus]')?.focus()
    return () => element.close()
  }, [])
  return <dialog ref={ref} className={'overlay ' + className} onCancel={close}
    aria-label={title} onClick={e => { if (e.target === e.currentTarget) close() }}>
    {children}
  </dialog>
}
