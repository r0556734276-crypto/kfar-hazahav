export type ToastKind = 'info' | 'success' | 'error'

export interface ToastAction{
    label: string
    run: () => void
}

export interface Toast{
    id: number;
    text: string;
    kind: ToastKind;
    action?: ToastAction;
}