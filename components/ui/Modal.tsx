"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
    onClose: () => void;
    children: ReactNode;
    isOpen: boolean;
}

const Modal = ({ onClose, children, isOpen }: ModalProps) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onClose]);

    const handleClose = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    if (!isOpen || typeof document === "undefined") {
        return null;
    }

    return createPortal(
        <div onClick={handleClose} className="fixed inset-0 z-90 bg-black/50">
            <div
                role="dialog"
                aria-modal="true"
                className="absolute left-1/2 top-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-xl md:w-auto"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 cursor-pointer transition-colors duration-250 hover:text-blue-500"
                >
                    <X className="h-4 w-4" />
                </button>

                {children}
            </div>
        </div>,
        document.body,
    );
};

export default Modal;