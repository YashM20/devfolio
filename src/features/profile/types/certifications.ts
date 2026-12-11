export type Certification = {
  title: string;
  issuer: string;
  issuerLogoURL?: string;
  issuerIconName?: string;
  issueDate: string;
  credentialID: string;
  credentialURL: string;
  /** Self-hosted copy of the certificate (path under /public), kept in case the issuer's link breaks. */
  localCopyURL?: string;
};
