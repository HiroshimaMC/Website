export type LoadingStore = {
  isLoading: boolean;
  turnOnLoading: () => void,
  turnOffLoading: () => void
}