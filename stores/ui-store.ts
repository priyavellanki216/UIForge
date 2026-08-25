import { makeAutoObservable } from 'mobx';

export const componentNames = [
  'Button',
  'Input',
  'Select',
  'Modal',
  'Tabs',
  'Card',
  'Toast',
  'Data Table',
  'Navigation',
] as const;

export type ComponentName = (typeof componentNames)[number];
export type Viewport = 'desktop' | 'tablet' | 'mobile';
export type Theme = 'light' | 'dark';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface PlaygroundConfig {
  buttonVariant: ButtonVariant;
  buttonSize: ButtonSize;
  buttonDisabled: boolean;
  buttonLoading: boolean;
  buttonIcon: boolean;
  inputValue: string;
  selectValue: string;
  modalOpen: boolean;
  activeTab: string;
  toastVisible: boolean;
  navigationOpen: boolean;
  tableFilter: string;
}

class UIStore {
  selectedComponent: ComponentName = 'Button';
  viewport: Viewport = 'desktop';
  theme: Theme = 'light';
  config: PlaygroundConfig = {
    buttonVariant: 'primary',
    buttonSize: 'medium',
    buttonDisabled: false,
    buttonLoading: false,
    buttonIcon: true,
    inputValue: 'Design systems, made visible.',
    selectValue: 'Production ready',
    modalOpen: false,
    activeTab: 'Overview',
    toastVisible: true,
    navigationOpen: false,
    tableFilter: '',
  };

  constructor() {
    makeAutoObservable(this);
  }

  selectComponent(component: ComponentName) {
    this.selectedComponent = component;
  }

  setViewport(viewport: Viewport) {
    this.viewport = viewport;
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
  }

  setConfig<K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) {
    this.config[key] = value;
  }

  resetConfig() {
    this.config = {
      buttonVariant: 'primary',
      buttonSize: 'medium',
      buttonDisabled: false,
      buttonLoading: false,
      buttonIcon: true,
      inputValue: 'Design systems, made visible.',
      selectValue: 'Production ready',
      modalOpen: false,
      activeTab: 'Overview',
      toastVisible: true,
      navigationOpen: false,
      tableFilter: '',
    };
  }
}

export const uiStore = new UIStore();
