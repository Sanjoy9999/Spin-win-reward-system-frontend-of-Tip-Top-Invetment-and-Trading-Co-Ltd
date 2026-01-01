import { GIFTS } from "./gifts";

export type WheelSection =
  | {
      id: number;
      label: string;
      type: "GIFT";
      giftId: 1 | 2 | 3 | 4;
      image: string;
    }
  | {
      id: number;
      label: string;
      type: "NO_WIN";
    };

export const WHEEL_SECTIONS: WheelSection[] = [
  {
    id: 1,
    label: "Gift 1",
    type: "GIFT",
    giftId: 1,
    image: GIFTS[0].image,
  },
  {
    id: 2,
    label: "Gift 2",
    type: "GIFT",
    giftId: 2,
    image: GIFTS[1].image,
  },
  {
    id: 3,
    label: "Gift 3",
    type: "GIFT",
    giftId: 3,
    image: GIFTS[2].image,
  },
  {
    id: 4,
    label: "Gift 4",
    type: "GIFT",
    giftId: 4,
    image: GIFTS[3].image,
  },
  {
    id: 5,
    label: "Better Luck Next Time",
    type: "NO_WIN",
  },
];

export const WHEEL_SECTION_COUNT = WHEEL_SECTIONS.length;
export const SEGMENT_DEGREES = 360 / WHEEL_SECTION_COUNT;
