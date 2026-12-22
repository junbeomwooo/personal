import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'da'],
 
  // Used when no locale matches
  defaultLocale: 'en',

  // No hreflang Link header: the page <head> already lists the languages,
  // and the header pointed x-default at "/", which only redirects
  alternateLinks: false
});
 
// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);