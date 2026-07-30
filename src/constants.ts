import recording01 from './assets/landing/newLanding/recording-01.svg';
import recording03 from './assets/landing/newLanding/recording-03.svg';
import disc02 from './assets/landing/newLanding/disc-02.svg';
import chromecast from './assets/landing/newLanding/chrome-cast.svg';
import sliders04 from './assets/landing/newLanding/sliders-04.svg';
import { styled } from '@mui/material';
import logo1 from './assets/landing/newLanding/brands/logo1.svg';
import logo2 from './assets/landing/newLanding/brands/logo2.svg';
import logo3 from './assets/landing/newLanding/brands/logo3.svg';
import logo4 from './assets/landing/newLanding/brands/logo4.svg';
import logo5 from './assets/landing/newLanding/brands/logo5.svg';
import logo6 from './assets/landing/newLanding/brands/logo6.svg';
import logo7 from './assets/landing/newLanding/brands/logo7.svg';
import logo8 from './assets/landing/newLanding/brands/logo8.svg';
import logo9 from './assets/landing/newLanding/brands/logo9.svg';
import logo10 from './assets/landing/newLanding/brands/logo10.svg';
import logo11 from './assets/landing/newLanding/brands/logo11.svg';
import { useTranslation } from 'react-i18next';

export const logosSlider = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6,
    logo7,
    logo8,
    logo9,
    logo10,
    logo11
]

export const useBrainwaveServices = (): string[] => {
  const { t } = useTranslation();
  return t('brainwave_services', { returnObjects: true }) as string[];
};

export const brainwaveServicesIcons: string[] = [
    recording03,
    recording01,
    disc02,
    chromecast,
    sliders04,
];

export const ProcessText = styled('span')(() => ({
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#B2F326'
}));

export interface ServiceCard {
    id: string;
    title: string;
    color: string;
    description: string;
    features: {
        title?: string;
        items: string[];
    }[];
}

export const useServicesData = (): ServiceCard[] => {
  const { t } = useTranslation();

  const getFeatures = (path: string): ServiceCard["features"] =>
    (t(path, { returnObjects: true }) as any[]).map((f) => ({
      title: f.title,
      items: f.items
    }));

  return [
    {
      id: 'drive',
      title: t('services.drive.title'),
      description: t('services.drive.description'),
      color: '#dadada',
      features: getFeatures('services.drive.features')
    },
    {
      id: 'foundation',
      title: t('services.foundation.title'),
      description: t('services.foundation.description'),
      color: '#0ab6bc',
      features: getFeatures('services.foundation.features')
    },
    {
      id: 'evolution',
      title: t('services.evolution.title'),
      description: t('services.evolution.description'),
      color: '#b2f326',
      features: getFeatures('services.evolution.features')
    }
  ];
};
