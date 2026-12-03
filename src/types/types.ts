import type {
  Ref,
  ChangeEventHandler,
  FocusEventHandler,
  ComponentProps,
} from "react";
import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { z } from "zod";
import type { Button } from "@/components/ui/button";
import type { contactSchema, BookForm } from "@/schema/formSchema";

export interface NightclubEventType {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  content: string;
  date: string;
  doorsOpen: string;
  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  heroAsset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  location: string;
  category: string;
  lineup: string[];
  schedule: ScheduleItemType[];
  price: string;
  ageLimit: string;
  isFeatured: boolean;
}

export interface ScheduleItemType {
  time: string;
  label: string;
}

export interface ReservationType {
  name: string;
  email: string;
  table: string;
  guests: string;
  date: string;
  phone: string;
  eventId: number;
  id: number;
}

export interface BookingFormType {
  events: NightclubEventType[];
  bookedTables: string[];
  eventId?: string;
  table?: string;
  hasEvent: boolean;
}

export interface ValidationType {
  events: NightclubEventType[];
  register: UseFormRegister<BookForm>;
  errors: FieldErrors<BookForm>;
}

export type ContactFormType = z.infer<typeof contactSchema>;

export interface EventCardType {
  event: NightclubEventType;
  imageRight?: boolean;
}

export type SelectType = {
  events: NightclubEventType[];
} & ComponentProps<"select">;

export interface FooterType {
  className?: string;
  imgClassName?: string;
  img: string;
  alt: string;
  text: string;
  time: string;
}

export interface FooterInfoType {
  title: string;
  infoOne: string;
  infoTwo: string;
  className?: string;
}

export interface InputType {
  type: string;
  name?: string;
  placeholder: string;
  value?: string;
  readOnly?: boolean;
  ref?: Ref<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
}

export interface TextAreaType {
  name: string;
  placeholder: string;
  ref?: Ref<HTMLTextAreaElement>;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: FocusEventHandler<HTMLTextAreaElement>;
}

export interface GalleryImageType {
  id: number;
  description: string;
  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface GallerySliderType {
  images: GalleryImageType[];
}

export interface RollingTextType {
  navLabel: string;
}

export interface SectionSubTitleType {
  title: string;
}

export interface SectionTitleType {
  title: string;
}

export interface ClassNameType {
  className?: string;
}

export interface SubHeroType {
  title: string;
}

export interface TableOverviewType {
  hasEvent: boolean;
  bookedTables: string[];
}

export interface WelcomeCardType {
  title: string;
  image: string;
  alt: string;
  icon: string;
}

export type PaginationLinkType = {
  isActive?: boolean;
} & Pick<ComponentProps<typeof Button>, "size"> &
  ComponentProps<"a">;

export interface EventDetailTypes {
  event: NightclubEventType;
}

export interface CommentType {
  id: number;
  eventId: number;
  name: string;
  content: string;
  date: string;
}
