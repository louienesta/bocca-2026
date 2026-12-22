export interface FigmaLogoLayer {
  asset: string;
  x: number;
  y: number;
  width: number;
  height: number;
  mask?: string;
  maskPosition?: string;
  maskSize?: string;
}

export interface FigmaClientLogo {
  name: string;
  width: number;
  height: number;
  asset?: string;
  layers?: FigmaLogoLayer[];
}

const asset = (name: string) => `/images/client-logos/${name}.svg`;

// Original vector assets and order from the Figma “Frame with real logos”.
export const figmaClientLogos: FigmaClientLogo[] = [
  { name: 'Waves', width: 138, height: 61, asset: asset('imgWavesLogo') },
  {
    name: 'Ballerup Centret',
    width: 117,
    height: 91,
    asset: asset('imgBallerupCentretLogo'),
  },
  { name: 'apotek', width: 238, height: 82, asset: asset('imgApotekLogo') },
  { name: 'RO’s Torv', width: 107, height: 101, asset: asset('imgGroup') },
  {
    name: 'Region Hovedstadens Psykiatri',
    width: 67,
    height: 67,
    asset: asset('imgGroup1'),
  },
  {
    name: 'Spinderiet',
    width: 272,
    height: 25,
    asset: asset('imgSpinderietLogo'),
  },
  {
    name: 'Frelsens Hær',
    width: 95,
    height: 111,
    asset: asset('imgFrelsensHaerLogo'),
  },
  { name: 'RUC', width: 142, height: 60, asset: asset('imgRuc') },
  {
    name: 'Waterfront Shopping',
    width: 118,
    height: 91,
    asset: asset('imgWaterfrontLogo'),
  },
  {
    name: 'Dyrenes Beskyttelse',
    width: 227,
    height: 64,
    asset: asset('imgDyrenesBeskyttelseLogo1'),
  },
  {
    name: 'Bytorv Horsens',
    width: 154,
    height: 60,
    asset: asset('imgBytorvHorsensLogo'),
  },
  { name: 'Newsec', width: 200, height: 56, asset: asset('imgNewsecLogo') },
  {
    name: 'Industriens Pension',
    width: 315,
    height: 68,
    asset: asset('imgIndustriensPensionLogo'),
  },
  {
    name: 'Best Travel',
    width: 269,
    height: 62,
    layers: [
      {
        asset: asset('imgGroup2'),
        x: 74.57,
        y: 8.62,
        width: 194.42,
        height: 28.82,
      },
      {
        asset: asset('imgGroup3'),
        x: 77.69,
        y: 44.21,
        width: 87.99,
        height: 17.79,
      },
      { asset: asset('imgGroup4'), x: 0, y: 0, width: 63.24, height: 61.56 },
    ],
  },
  {
    name: 'Nørreport Centret',
    width: 242,
    height: 58,
    asset: asset('imgNorreportCentretLogo'),
  },
  {
    name: 'ONDRIVE Leasing',
    width: 391,
    height: 55,
    asset: asset('imgLayer1'),
  },
  {
    name: 'Farum Bytorv',
    width: 260,
    height: 48,
    layers: [
      {
        asset: asset('imgGroup5'),
        x: 65.7,
        y: 0.02,
        width: 194.29,
        height: 32.39,
      },
      {
        asset: asset('imgGroup6'),
        x: 65.68,
        y: 38.84,
        width: 194.22,
        height: 9.16,
      },
      {
        asset: asset('imgVector'),
        x: 0.7,
        y: 0.99,
        width: 45.11,
        height: 46.09,
      },
      {
        asset: asset('imgVector1'),
        x: 1.09,
        y: 24.45,
        width: 44.3,
        height: 22.63,
      },
      {
        asset: asset('imgVector2'),
        x: 1.09,
        y: 0.99,
        width: 44.3,
        height: 22.63,
      },
      {
        asset: asset('imgGroup8'),
        x: 0.05,
        y: 0.33,
        width: 46.4,
        height: 47.41,
        mask: asset('imgGroup7'),
        maskPosition: '0.65px 0.66px',
        maskSize: '45.11px 46.09px',
      },
      { asset: asset('imgVector3'), x: 0, y: 0, width: 46.67, height: 47.68 },
    ],
  },
  {
    name: 'Dades',
    width: 177,
    height: 48,
    layers: [
      {
        asset: asset('imgGroup11'),
        x: 0.12,
        y: 0,
        width: 175.61,
        height: 47.95,
        mask: `${asset('imgGroup9')}, ${asset('imgGroup10')}`,
        maskPosition: '0 0, 0 0',
        maskSize: '177px 48px, 175.61px 47.95px',
      },
    ],
  },
  {
    name: 'PsykInfo',
    width: 242,
    height: 60,
    asset: asset('imgPsykInfoLogo'),
  },
  {
    name: 'DSB',
    width: 114,
    height: 114,
    layers: [
      {
        asset: asset('imgGroup13'),
        x: -0.01,
        y: 5.7,
        width: 114.01,
        height: 102.11,
        mask: asset('imgGroup12'),
        maskPosition: '0 -5.7px',
        maskSize: '114px 114px',
      },
    ],
  },
  {
    name: 'Motortramp',
    width: 349,
    height: 52,
    asset: asset('imgMotortrampLogo'),
  },
  {
    name: 'Danish Minies',
    width: 352,
    height: 46,
    layers: [
      {
        asset: asset('imgGroup15'),
        x: 0.02,
        y: 0,
        width: 351.93,
        height: 46.02,
        mask: asset('imgGroup14'),
        maskPosition: '0 0',
        maskSize: '352px 46px',
      },
    ],
  },
  {
    name: 'Viby Centret',
    width: 99,
    height: 115,
    asset: asset('imgVibyCentretLogo'),
  },
  {
    name: 'Sct. Mathias Centret',
    width: 186,
    height: 81,
    asset: asset('imgSctMathiasCentretLogo'),
  },
  {
    name: 'Hørsholm Midtpunkt',
    width: 305,
    height: 54,
    asset: asset('imgHorsholmMidtpunktLogo'),
  },
  {
    name: 'Sankt Lukas Fonden',
    width: 298,
    height: 67,
    layers: [
      {
        asset: asset('skt-lukas-wordmark'),
        x: 0,
        y: 47.9561,
        width: 298,
        height: 19.0439,
      },
      {
        asset: asset('skt-lukas-dove'),
        x: 125.2366,
        y: 0,
        width: 40.0773,
        height: 41.1054,
      },
    ],
  },
];
