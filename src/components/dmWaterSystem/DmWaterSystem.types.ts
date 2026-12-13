export type DmWaterStreetOption = "Straße 1" | "Straße 2";

export interface DmWaterFormData {
  street: DmWaterStreetOption | "";
  time: string;
  displayEc: string;
  sampleEc: string;
}

export interface DmWaterSystemProps {
  initialValues?: Partial<DmWaterFormData>;
  onFormChange?: (data: DmWaterFormData) => void;
  onFormReset?: () => void;
}
