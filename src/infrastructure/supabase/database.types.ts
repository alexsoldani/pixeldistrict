export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      agenda_items: {
        Row: {
          category: string;
          created_at: string;
          display_date: string;
          id: string;
          iso_date: string;
          location: string;
          note: string | null;
          time: string;
          title: string;
          updated_at: string;
          weekday: string;
        };
        Insert: {
          category: string;
          created_at?: string;
          display_date: string;
          id?: string;
          iso_date: string;
          location: string;
          note?: string | null;
          time: string;
          title: string;
          updated_at?: string;
          weekday: string;
        };
        Update: Partial<Database["public"]["Tables"]["agenda_items"]["Insert"]>;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          name: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          name: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["newsletter_subscribers"]["Insert"]
        >;
        Relationships: [];
      };
      site_content: {
        Row: {
          church_name: string;
          focus_label: string;
          focus_text: string;
          id: string;
          location_label: string;
          location_text: string;
          newsletter_description: string;
          newsletter_title: string;
          subtitle: string;
          title: string;
          tone_label: string;
          tone_text: string;
          updated_at: string;
        };
        Insert: {
          church_name: string;
          focus_label: string;
          focus_text: string;
          id?: "default";
          location_label: string;
          location_text: string;
          newsletter_description: string;
          newsletter_title: string;
          subtitle: string;
          title: string;
          tone_label: string;
          tone_text: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["site_content"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
