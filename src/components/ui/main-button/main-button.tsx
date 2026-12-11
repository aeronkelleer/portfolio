import IntentLink from '@/components/utility/intent-link/intent-link';
import clsx from 'clsx';
import Image from 'next/image';
import s from './main-button.module.scss';

// ^======================== MainButton ========================^ //

type MainButtonProps = {
  className: string;
  href: string;
  text: string;
  iconPath: string;
  color?: 'orange' | 'gray';
  download?: boolean;
  onMainButtonClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

function MainButton(mainButtonProps: MainButtonProps): React.JSX.Element {
  const { className, href, text, iconPath, color = 'orange', download, onMainButtonClick } = mainButtonProps;
  return (
    <IntentLink
      className={clsx(className, s.main_button, s[`_${color}`])}
      href={href}
      onClick={onMainButtonClick}
      download={download}
    >
      <div className={s.blink} />
      <p className={s.text}>{text}</p>
      <Image className={s.icon} src={iconPath} width={10} height={10} alt='' />
    </IntentLink>
  );
}
export default MainButton;
