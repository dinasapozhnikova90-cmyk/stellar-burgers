import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { ModalOverlayUI } from '@ui';
import { memo } from 'react';

import type { TModalUIProps } from './type';

import styles from './modal.module.css';

export const ModalUI = memo(function ModalUI({
  title,
  onClose,
  children,
}: TModalUIProps): React.JSX.Element {
  return (
    <>
      <div className={styles.modal}>
        <div className={styles.header}>
          {typeof title === 'string' ? (
            <h3 className="text text_type_main-medium">{title}</h3>
          ) : (
            title
          )}
          <button className={styles.button} type="button" aria-label="Закрыть">
            <CloseIcon type="primary" onClick={onClose} />
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
      <ModalOverlayUI onClick={onClose} />
    </>
  );
});
