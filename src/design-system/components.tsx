import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, useId } from "react";

const assetPath = "/assets";

type ButtonVariant = "primary" | "secondary" | "text";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`ds-button ds-button--${variant} ${fullWidth ? "ds-button--full" : ""} ${className}`}
      {...props}
    />
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  required?: boolean;
  appearance?: "outline" | "filled";
}

export function TextField({
  label,
  required,
  appearance = "outline",
  id,
  className = "",
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <label className={`ds-field ${className}`} htmlFor={fieldId}>
      <span className="ds-field__label">
        {label}
        {required && <span className="ds-required">*</span>}
      </span>
      <input
        className={`ds-field__control ds-field__control--${appearance}`}
        id={fieldId}
        required={required}
        {...props}
      />
    </label>
  );
}

interface CheckboxProps {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ checked, label, onChange }: CheckboxProps) {
  const id = useId();
  return (
    <label className="ds-checkbox" htmlFor={id}>
      <input
        checked={checked}
        id={id}
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      <span>{label}</span>
    </label>
  );
}

interface PhotoFieldProps {
  attached?: boolean;
  label?: string;
  onAdd: () => void;
  onRemove?: () => void;
}

export function PhotoField({
  attached = false,
  label = "Hình ảnh",
  onAdd,
  onRemove,
}: PhotoFieldProps) {
  return (
    <div className="ds-photo-field">
      <span className="ds-field__label">
        {label}
        <span className="ds-required">*</span>
      </span>
      {attached ? (
        <div className="ds-photo-field__preview">
          <img alt="Bột mì đã đính kèm" src={`${assetPath}/cd149.png`} />
          <Button
            aria-label="Xóa hình ảnh"
            className="ds-photo-field__remove"
            onClick={onRemove}
            type="button"
            variant="text"
          >
            ×
          </Button>
        </div>
      ) : (
        <Button
          aria-label="Thêm hình ảnh"
          className="ds-photo-field__add"
          onClick={onAdd}
          type="button"
          variant="secondary"
        >
          <img alt="" src={`${assetPath}/f5ec2.svg`} />
        </Button>
      )}
    </div>
  );
}

interface AccordionProps {
  children: ReactNode;
  expanded: boolean;
  onToggle: () => void;
  title: string;
}

export function Accordion({ children, expanded, onToggle, title }: AccordionProps) {
  return (
    <section className="ds-accordion">
      <Button
        aria-expanded={expanded}
        className="ds-accordion__trigger"
        onClick={onToggle}
        type="button"
        variant="text"
      >
        <span>{title}</span>
        <img alt="" className={expanded ? "is-expanded" : ""} src={`${assetPath}/6ee51.svg`} />
      </Button>
      {expanded && <div className="ds-accordion__content">{children}</div>}
    </section>
  );
}

export function AppHeader({ title }: { title: string }) {
  return (
    <header className="ds-header">
      <Button aria-label="Quay lại" className="ds-header__back" type="button" variant="text">
        <img alt="" src={`${assetPath}/2fe8a.svg`} />
      </Button>
      <span className="ds-header__title">{title}</span>
      <span aria-hidden="true" className="ds-header__balance" />
    </header>
  );
}

interface BottomActionProps {
  disabled?: boolean;
  label: string;
  onClick: () => void;
}

export function BottomAction({ disabled = false, label, onClick }: BottomActionProps) {
  return (
    <footer className="ds-bottom-action">
      <Button disabled={disabled} fullWidth onClick={onClick} type="button">
        {label}
      </Button>
    </footer>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDialog({ open, onCancel, onConfirm }: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="ds-dialog-backdrop" role="presentation">
      <section
        aria-describedby="confirm-description"
        aria-labelledby="confirm-title"
        aria-modal="true"
        className="ds-dialog"
        role="dialog"
      >
        <span className="ds-dialog__title" id="confirm-title">
          Bạn có chắc muốn ?
        </span>
        <span className="ds-dialog__description" id="confirm-description">
          Ghi nhận chương trình hỗ trợ bán hàng
        </span>
        <Button fullWidth onClick={onConfirm} type="button">
          Xác nhận
        </Button>
        <Button fullWidth onClick={onCancel} type="button" variant="text">
          Hủy
        </Button>
      </section>
    </div>
  );
}
