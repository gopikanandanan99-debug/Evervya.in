/* Site settings — safe to commit.
   The Supabase "anon" (public) key is designed to be used in the browser; the enquiries table is
   protected by Row Level Security so visitors can only INSERT, never read (see supabase/migrations).
   NEVER put the service_role key here. */
window.EVERVYA_CONFIG = {
  supabaseUrl: '',        // e.g. 'https://abcdefghijkl.supabase.co'  (Supabase → Project Settings → API)
  supabaseAnonKey: '',    // the "anon public" key from the same page
  instagramUrl: '',       // e.g. 'https://www.instagram.com/your_handle/'
  whatsappNumber: '',     // optional, digits with country code, e.g. '919800000000'
};
