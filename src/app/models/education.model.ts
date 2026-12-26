export interface Education {
  readonly title: string;
  readonly institution: string;
  readonly period: string;
  readonly detail: string;
  /** A picture of the certificate under public/, which anyone can open. */
  readonly certificateUrl?: string;
}
