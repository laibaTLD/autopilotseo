import type { ReactElement } from 'react';

export type PageProps = {
  currentView: string;
  navigateTo: (view: string) => void;
  onGetStarted: () => void;
  onSignIn: () => void;
};

export interface PageModule {
  id: string;
  route: string;
  title: string;
  render: (props: PageProps) => ReactElement;
  fetchData?: () => Promise<any>;
}
