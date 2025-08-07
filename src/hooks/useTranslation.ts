import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { translations } from '../translations/translations';

export const useTranslation = () => {
  const language = useSelector((state: RootState) => state.language.language);

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  };

  return { t, language };
};