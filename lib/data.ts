export type Category = 'us' | 'international' | 'report' | 'state';

export type NewsItem = {
  id: string;
  headline: string;
  body: string;
  category: Category;
  date: string;
  source: string;
  stat?: string;
  status?: string;
};

export const newsItems: NewsItem[] = [
  {
    id: '1',
    headline: 'U.S. executions nearly doubled in 2025',
    body: 'A total of 47 prisoners were executed across 11 states, up from 25 in 2024. This marks the highest number in 16 years.',
    category: 'us',
    date: '2025-12-31',
    source: 'The Guardian',
    stat: '47 executions',
    status: 'Confirmed'
  },
  {
    id: '2',
    headline: 'Florida executed 19 prisoners in a single year',
    body: 'Florida broke its own record, accounting for 40% of the national total. The state executed 19 people in 2025, more than doubling its previous annual record.',
    category: 'state',
    date: '2025-12-15',
    source: 'NPR',
    stat: '19 executions',
    status: 'Record high'
  },
  {
    id: '3',
    headline: 'Global executions hit 44-year high',
    body: 'State-sanctioned killings worldwide rose sharply in 2025, driven largely by a surge in Iran, which executed at least 2,159 people.',
    category: 'international',
    date: '2026-05-17',
    source: 'Amnesty International',
    stat: '2,159 in Iran',
    status: 'Alarming'
  },
  {
    id: '4',
    headline: 'Amnesty International report details execution surge',
    body: 'The nonprofit reported that the number of executions worldwide rose to levels not seen since 1981. The report excludes suspected thousands of executions in China.',
    category: 'report',
    date: '2026-05-17',
    source: 'NPR',
    stat: '44-year high',
    status: 'Reported'
  },
  {
    id: '5',
    headline: 'Texas executes 8 prisoners in 2025',
    body: 'Texas continued its use of the death penalty, though its total was lower than Florida. The state carried out 8 executions.',
    category: 'state',
    date: '2025-12-20',
    source: 'Death Penalty Information Center',
    stat: '8 executions',
    status: 'Steady'
  },
  {
    id: '6',
    headline: 'Iran more than doubles executions compared to 2024',
    body: 'Iran executed 2,159 people in 2025, accounting for the majority of global executions. The regime continues to use the death penalty for drug offenses.',
    category: 'international',
    date: '2025-12-31',
    source: 'Amnesty International',
    stat: 'Increase of 100%+',
    status: 'Critical'
  },
  {
    id: '7',
    headline: '47 executions in U.S.: highest since 2010',
    body: 'The total of 47 executions is the highest since 2010, when 46 were carried out. The increase is largely attributed to Florida.',
    category: 'us',
    date: '2025-12-31',
    source: 'WVTM13',
    stat: '47 total',
    status: 'Trending'
  },
  {
    id: '8',
    headline: 'Death penalty remains controversial in the U.S.',
    body: 'While executions rose, public opinion remains divided. Several states have imposed moratoriums, but others have accelerated use.',
    category: 'us',
    date: '2025-12-28',
    source: 'The Guardian',
    status: 'Ongoing debate'
  }
];

export const categories: Category[] = ['us', 'international', 'report', 'state'];

export const categoryLabels: Record<Category, string> = {
  us: 'United States',
  international: 'International',
  report: 'Reports',
  state: 'State Highlights'
};
// hmm
// adjust
// tweak
// nudge
