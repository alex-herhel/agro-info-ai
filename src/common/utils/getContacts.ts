import { AUTHOR_CONTACTS } from "../constants";

export function getContacts() {
  return AUTHOR_CONTACTS.filter(({ url }) => url);
}
