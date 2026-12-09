import React, { useId } from 'react';
import type { AppId, IconStyleMode } from '../types/os';

interface IconProps {
  size?: number;
  className?: string;
}

interface AppIconProps extends IconProps {
  appId: AppId;
  mode?: IconStyleMode;
}

/**
 * 100% 官方矢量品牌标志（路径完整取自 lobehub/lobe-icons 官方 static-svg），
 * 供桌面图标、Dock 与各客户端内页共用。
 */
export const BrandGlyph: React.FC<{
  appId: Exclude<AppId, 'finder' | 'settings'>;
  size?: number;
  color?: string;
  monochrome?: boolean;
  className?: string;
}> = ({ appId, size = 24, color = 'currentColor', monochrome = false, className = '' }) => {
  const uid = useId().replace(/:/g, '');

  switch (appId) {
    case 'chatgpt':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          fillRule="evenodd"
          className={className}
          aria-hidden="true"
        >
          <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
        </svg>
      );

    case 'claude':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={monochrome ? color : color === 'currentColor' ? '#D97757' : color}
          fillRule="nonzero"
          className={className}
          aria-hidden="true"
        >
          <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
        </svg>
      );

    case 'gemini': {
      const pathD =
        'M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z';
      if (monochrome) {
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path d={pathD} fill={color} />
          </svg>
        );
      }
      const g0 = `gem-0-${uid}`;
      const g1 = `gem-1-${uid}`;
      const g2 = `gem-2-${uid}`;
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d={pathD} fill="#3186FF" />
          <path d={pathD} fill={`url(#${g0})`} />
          <path d={pathD} fill={`url(#${g1})`} />
          <path d={pathD} fill={`url(#${g2})`} />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id={g0} x1="7" x2="11" y1="15.5" y2="12">
              <stop stopColor="#08B962" />
              <stop offset="1" stopColor="#08B962" stopOpacity="0" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id={g1} x1="8" x2="11.5" y1="5.5" y2="11">
              <stop stopColor="#F94543" />
              <stop offset="1" stopColor="#F94543" stopOpacity="0" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id={g2} x1="3.5" x2="17.5" y1="13.5" y2="12">
              <stop stopColor="#FABC12" />
              <stop offset=".46" stopColor="#FABC12" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );
    }

    case 'grok':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          fillRule="evenodd"
          className={className}
          aria-hidden="true"
        >
          <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" />
        </svg>
      );

    case 'perplexity':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={monochrome ? color : color === 'currentColor' ? '#22B8CD' : color}
          fillRule="nonzero"
          className={className}
          aria-hidden="true"
        >
          <path d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z" />
        </svg>
      );

    case 'cursor':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          fillRule="evenodd"
          className={className}
          aria-hidden="true"
        >
          <path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z" />
        </svg>
      );

    case 'midjourney':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          fillRule="evenodd"
          className={className}
          aria-hidden="true"
        >
          <path d="M22.369 17.676c-1.387 1.259-3.17 2.378-5.332 3.417.044.03.086.057.13.083l.018.01.019.012c.216.123.42.184.641.184.222 0 .426-.061.642-.184l.018-.011.019-.011c.14-.084.266-.178.492-.366l.178-.148c.279-.232.426-.342.625-.456.304-.174.612-.266.949-.266.337 0 .645.092.949.266l.023.014c.188.109.334.219.602.442l.178.148c.221.184.346.278.483.36l.028.017.018.01c.21.12.407.181.62.185h.022a.31.31 0 110 .618c-.337 0-.645-.092-.95-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.02-.014a5.356 5.356 0 01-.49-.377l-.159-.132a3.836 3.836 0 00-.483-.36l-.027-.017-.019-.01a1.256 1.256 0 00-.641-.185c-.222 0-.426.061-.641.184l-.02.011-.018.011c-.14.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.51.39l-.022.014-.022.014-.09.054a1.868 1.868 0 01-.95.266c-.337 0-.644-.092-.949-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.026-.017a4.881 4.881 0 01-.425-.325.308.308 0 01-.12-.1l-.098-.081a3.836 3.836 0 00-.483-.36l-.027-.017-.019-.01a1.256 1.256 0 00-.641-.185c-.222 0-.426.061-.642.184l-.018.011-.019.011c-.14.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.51.39l-.023.014-.022.014-.09.054A1.868 1.868 0 0112 22c-.337 0-.645-.092-.949-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.021-.014a5.356 5.356 0 01-.49-.377l-.158-.132a3.836 3.836 0 00-.483-.36l-.028-.017-.018-.01a1.256 1.256 0 00-.642-.185c-.221 0-.425.061-.641.184l-.019.011-.018.011c-.141.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.511.39l-.022.014-.022.014-.09.054a1.868 1.868 0 01-.986.264c-.746-.09-1.319-.38-1.89-.866l-.035-.03c-.047-.041-.118-.106-.192-.174l-.196-.181-.107-.1-.011-.01a1.531 1.531 0 00-.336-.253.313.313 0 00-.095-.03h-.005c-.119.022-.238.059-.361.11a.308.308 0 01-.077.061l-.008.005a.309.309 0 01-.126.034 5.66 5.66 0 00-.774.518l-.416.324-.055.043a6.542 6.542 0 01-.324.236c-.305.207-.552.315-.8.315a.31.31 0 01-.01-.618h.01c.09 0 .235-.062.438-.198l.04-.027c.077-.054.163-.117.27-.199l.385-.301.06-.047c.268-.206.506-.373.73-.505l-.633-1.21a.309.309 0 01.254-.451l20.287-1.305a.309.309 0 01.228.537zm-1.118.14L2.369 19.03l.423.809c.128-.045.256-.078.388-.1a.31.31 0 01.052-.005c.132 0 .26.032.386.093.153.073.294.179.483.35l.016.015.092.086.144.134.097.089c.065.06.125.114.16.144.485.418.948.658 1.554.736h.011a1.25 1.25 0 00.6-.172l.021-.011.019-.011.018-.011c.141-.084.266-.178.492-.366l.178-.148c.279-.232.426-.342.625-.456.305-.174.612-.266.95-.266.336 0 .644.092.948.266l.023.014c.188.109.335.219.603.442l.177.148c.222.184.346.278.484.36l.027.017.019.01c.215.124.42.185.641.185.222 0 .426-.061.641-.184l.019-.011.018-.011c.141-.084.267-.178.493-.366l.177-.148c.28-.232.427-.342.626-.456.304-.174.612-.266.949-.266.337 0 .644.092.949.266l.025.015c.187.109.334.22.603.443 1.867-.878 3.448-1.811 4.73-2.832l.02-.016zM3.653 2.026C6.073 3.06 8.69 4.941 10.8 7.258c2.46 2.7 4.109 5.828 4.637 9.149a.31.31 0 01-.421.335c-2.348-.945-4.54-1.258-6.59-1.02-1.739.2-3.337.792-4.816 1.703-.294.182-.62-.182-.405-.454 1.856-2.355 2.581-4.99 2.343-7.794-.195-2.292-1.031-4.61-2.284-6.709a.31.31 0 01.388-.442zM10.04 4.45c1.778.543 3.892 2.102 5.782 4.243 1.984 2.248 3.552 4.934 4.347 7.582a.31.31 0 01-.401.38l-.022-.01-.386-.154a10.594 10.594 0 00-.291-.112l-.016-.006c-.68-.247-1.199-.291-1.944-.101a.31.31 0 01-.375-.218C15.378 11.123 13.073 7.276 9.775 5c-.291-.201-.072-.653.266-.55zM4.273 2.996l.008.015c1.028 1.94 1.708 4.031 1.885 6.113.213 2.513-.31 4.906-1.673 7.092l-.02.031.003-.001c1.198-.581 2.47-.969 3.825-1.132l.055-.006c1.981-.23 4.083.029 6.309.837l.066.025-.007-.039c-.593-2.95-2.108-5.737-4.31-8.179l-.07-.078c-1.785-1.96-3.944-3.6-6.014-4.65l-.057-.028zm7.92 3.238l.048.048c2.237 2.295 3.885 5.431 4.974 9.191l.038.132.022-.004c.71-.133 1.284-.063 1.963.18l.027.01.066.024.046.018-.025-.073c-.811-2.307-2.208-4.62-3.936-6.594l-.058-.065c-1.02-1.155-2.103-2.132-3.15-2.856l-.015-.011z" />
        </svg>
      );

    case 'runway':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          fillRule="evenodd"
          className={className}
          aria-hidden="true"
        >
          <path d="M17.86 22.992c-2.669.245-4.887-2.876-6.597-4.454C10.398 24.759 1 24.177 1 17.86V6.15c0-.921.244-1.861.733-2.65C2.635 1.977 4.383.98 6.15 1h11.71c6.316 0 6.918 9.398.677 10.243l2.97 2.951c3.252 3.064.808 8.929-3.646 8.797zm-1.428-3.721c1.842 1.898 4.774-1.034 2.876-2.876l-5.132-5.132H11.3v2.876l4.436 4.436.696.696zM4.12 17.842c-.037 2.632 4.117 2.632 4.06 0V6.132c.038-1.316-1.353-2.35-2.612-1.955-.057.019-.113.037-.15.056-.79.301-1.335 1.09-1.317 1.936v11.673h.02zm13.74-9.68c2.632.037 2.632-4.098 0-4.06h-6.973c.526 1.109.395 2.857.413 4.06h6.56z" />
        </svg>
      );
  }
};

/** macOS 27 访达图标 */
export const FinderIcon: React.FC<IconProps> = ({ size = 48, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`fn-l-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#66C7FF" />
          <stop offset="100%" stopColor="#0E7AE6" />
        </linearGradient>
        <linearGradient id={`fn-r-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4F8FF" />
          <stop offset="100%" stopColor="#CFDFF2" />
        </linearGradient>
        <clipPath id={`fn-c-${uid}`}>
          <rect x="2" y="2" width="60" height="60" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#fn-c-${uid})`}>
        <rect x="2" y="2" width="60" height="60" fill={`url(#fn-r-${uid})`} />
        <path d="M2,2 H35 C30,19 29,34 36,41 H29 L27,62 H2 Z" fill={`url(#fn-l-${uid})`} />
        <path d="M35,2 C30,19 29,34 36,41 H29 L27,62" fill="none" stroke="#184C96" strokeWidth="1.3" strokeOpacity="0.35" />
      </g>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="19" y="20" width="3.5" height="7" rx="1.75" fill="#132642" />
      <rect x="41.5" y="20" width="3.5" height="7" rx="1.75" fill="#132642" />
      <path d="M18,41.5 C24,49.5 40,49.5 46,41.5" fill="none" stroke="#132642" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
};

/** macOS 27 系统设置齿轮图标 */
export const SettingsIcon: React.FC<IconProps> = ({ size = 48, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`st-bg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8E96A3" />
          <stop offset="100%" stopColor="#4B525E" />
        </linearGradient>
        <linearGradient id={`st-ring-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5F7FA" />
          <stop offset="100%" stopColor="#9DA6B5" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#st-bg-${uid})`} />
      <rect x="2.6" y="2.6" width="58.8" height="58.8" rx="13.4" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
      <g transform="translate(32,32)">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="-3.2"
            y="-22.5"
            width="6.4"
            height="8"
            rx="1.8"
            fill={`url(#st-ring-${uid})`}
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle r="16.5" fill={`url(#st-ring-${uid})`} />
        <circle r="11.2" fill="#323740" />
        <circle r="6.4" fill={`url(#st-ring-${uid})`} />
      </g>
    </svg>
  );
};

/** macOS 27 废纸篓图标 */
export const TrashIcon: React.FC<IconProps> = ({ size = 48, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`tr-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B8C2CE" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#E6ECF2" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9DA8B6" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <path d="M15,15 L19.5,53 C20,56.2 25.5,58.5 32,58.5 C38.5,58.5 44,56.2 44.5,53 L49,15 Z" fill={`url(#tr-body-${uid})`} stroke="#7E8A98" strokeWidth="1.2" />
      <ellipse cx="32" cy="15" rx="17" ry="4.5" fill="#DCE3EC" stroke="#8591A0" strokeWidth="1.2" />
      <ellipse cx="32" cy="15" rx="14" ry="2.8" fill="#7D8897" fillOpacity="0.48" />
      <line x1="23" y1="21" x2="25" y2="54" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="32" y1="21" x2="32" y2="55" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="41" y1="21" x2="39" y2="54" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
};

/**
 * macOS 27 应用图标（圆角方底 + 官方矢量图标，支持 standard / dark / clear 三种模式）
 */
export const MacAppIcon: React.FC<AppIconProps> = ({
  appId,
  size = 48,
  mode = 'standard',
  className = '',
}) => {
  if (appId === 'finder') return <FinderIcon size={size} className={className} />;
  if (appId === 'settings') return <SettingsIcon size={size} className={className} />;

  const isClear = mode === 'clear';
  const isDark = mode === 'dark';

  const getTileStyle = (): { bg: string; fg: string; mono: boolean; border: string } => {
    if (isClear) {
      return {
        bg: 'linear-gradient(160deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.16) 100%)',
        fg: '#FFFFFF',
        mono: true,
        border: 'rgba(255,255,255,0.58)',
      };
    }

    switch (appId) {
      case 'chatgpt':
        return isDark
          ? {
              bg: 'linear-gradient(180deg, #1E2025 0%, #101114 100%)',
              fg: '#FFFFFF',
              mono: false,
              border: 'rgba(255,255,255,0.2)',
            }
          : {
              bg: 'linear-gradient(180deg, #FFFFFF 0%, #EEF1F5 100%)',
              fg: '#141820',
              mono: false,
              border: 'rgba(255,255,255,0.9)',
            };
      case 'claude':
        return isDark
          ? {
              bg: 'linear-gradient(180deg, #271A15 0%, #160F0C 100%)',
              fg: '#D97757',
              mono: false,
              border: 'rgba(217,119,87,0.35)',
            }
          : {
              bg: 'linear-gradient(180deg, #E2805F 0%, #D16846 100%)',
              fg: '#FFF9F5',
              mono: true,
              border: 'rgba(255,255,255,0.42)',
            };
      case 'gemini':
        return isDark
          ? {
              bg: 'linear-gradient(180deg, #1A1D24 0%, #0F1116 100%)',
              fg: '#FFFFFF',
              mono: false,
              border: 'rgba(255,255,255,0.18)',
            }
          : {
              bg: 'linear-gradient(180deg, #FFFFFF 0%, #EFF4FB 100%)',
              fg: '#FFFFFF',
              mono: false,
              border: 'rgba(255,255,255,0.92)',
            };
      case 'grok':
        return {
          bg: 'linear-gradient(180deg, #1A1B1E 0%, #050506 100%)',
          fg: '#FFFFFF',
          mono: false,
          border: 'rgba(255,255,255,0.22)',
        };
      case 'perplexity':
        return isDark
          ? {
              bg: 'linear-gradient(180deg, #10252B 0%, #091519 100%)',
              fg: '#22B8CD',
              mono: false,
              border: 'rgba(34,184,205,0.32)',
            }
          : {
              bg: 'linear-gradient(180deg, #1E444D 0%, #0F262C 100%)',
              fg: '#31D0E4',
              mono: true,
              border: 'rgba(255,255,255,0.26)',
            };
      case 'cursor':
        return {
          bg: 'linear-gradient(180deg, #212227 0%, #0D0E11 100%)',
          fg: '#F8FAFC',
          mono: false,
          border: 'rgba(255,255,255,0.24)',
        };
      case 'midjourney':
        return isDark
          ? {
              bg: 'linear-gradient(180deg, #151923 0%, #0B0D12 100%)',
              fg: '#F8FAFC',
              mono: false,
              border: 'rgba(255,255,255,0.2)',
            }
          : {
              bg: 'linear-gradient(180deg, #FFFFFF 0%, #EDF2F8 100%)',
              fg: '#111827',
              mono: false,
              border: 'rgba(255,255,255,0.9)',
            };
      case 'runway':
        return {
          bg: 'linear-gradient(180deg, #18181C 0%, #08080A 100%)',
          fg: '#FFFFFF',
          mono: false,
          border: 'rgba(255,255,255,0.24)',
        };
    }
  };

  const tile = getTileStyle();
  const glyphSize = Math.round(size * 0.62);

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 select-none ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.225),
        background: tile.bg,
        border: `1px solid ${tile.border}`,
        boxShadow: isClear
          ? '0 6px 18px rgba(0,0,0,0.24), inset 0 1px 1px rgba(255,255,255,0.6)'
          : '0 6px 16px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.45)',
        backdropFilter: isClear ? 'blur(18px) saturate(180%)' : undefined,
      }}
    >
      <BrandGlyph
        appId={appId}
        size={glyphSize}
        color={tile.fg}
        monochrome={tile.mono}
        className={isClear ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]' : ''}
      />
    </div>
  );
};
