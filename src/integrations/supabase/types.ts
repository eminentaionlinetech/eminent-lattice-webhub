export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      marketplace_inventory: {
        Row: {
          amount_ngn: number
          category: string
          features: NonNullable<Json>
          is_sold: boolean
          price: string
          product_id: string
          reserved_order_reference: string | null
          reserved_until: string | null
          sold_at: string | null
          sold_order_reference: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          amount_ngn: number
          category: string
          features?: NonNullable<Json>
          is_sold?: boolean
          price: string
          product_id: string
          reserved_order_reference?: string | null
          reserved_until?: string | null
          sold_at?: string | null
          sold_order_reference?: string | null
          title: string
        }
        Update: {
          amount_ngn?: number
          category?: string
          features?: NonNullable<Json>
          is_sold?: boolean
          price?: string
          product_id?: string
          reserved_order_reference?: string | null
          reserved_until?: string | null
          sold_at?: string | null
          sold_order_reference?: string | null
          title?: string
        }
        Relationships: []
      }
      marketplace_orders: {
        Row: {
          amount_ngn: number
          claim_token_hash: string | null
          created_at: string
          customer_email: string
          paid_at: string | null
          payment_method: string
          product_id: string
          reference: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_ngn: number
          claim_token_hash?: string | null
          created_at?: string
          customer_email: string
          paid_at?: string | null
          payment_method: string
          product_id: string
          reference: string
          status?: string
        }
        Update: {
          amount_ngn?: number
          claim_token_hash?: string | null
          created_at?: string
          customer_email?: string
          paid_at?: string | null
          payment_method?: string
          product_id?: string
          reference?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "marketplace_catalog"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "marketplace_orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "marketplace_inventory"
            referencedColumns: ["product_id"]
          },
        ]
      }
    }
    Views: {
      marketplace_catalog: {
        Row: {
          amount_ngn: number | null
          category: string | null
          features: Json | null
          is_reserved: boolean | null
          is_sold: boolean | null
          price: string | null
          product_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          amount_ngn?: number | null
          category?: string | null
          features?: Json | null
          is_reserved?: never
          is_sold?: boolean | null
          price?: string | null
          product_id?: string | null
          title?: string | null
        }
        Update: {
          amount_ngn?: number | null
          category?: string | null
          features?: Json | null
          is_reserved?: never
          is_sold?: boolean | null
          price?: string | null
          product_id?: string | null
          title?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      consume_marketplace_credential_claim: {
        Args: { _claim_token_hash: string; _reference: string }
        Returns: boolean
      }
      finalize_marketplace_payment: {
        Args: {
          _amount_ngn: number
          _provider_status: string
          _reference: string
        }
        Returns: string
      }
      release_marketplace_order: {
        Args: { _reference: string }
        Returns: boolean
      }
      reserve_marketplace_order: {
        Args: {
          _claim_token_hash: string
          _customer_email: string
          _payment_method: string
          _product_id: string
          _reference: string
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
