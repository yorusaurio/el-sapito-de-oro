
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "access_links": {
                  Row: {
                    "created_at": string,"expires_at": string | null,"id": string,"label": string | null,"last_used_at": string | null,"recipient_id": string,"revoked_at": string | null,"token_hash": string,"use_count": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"expires_at"?: string | null,"id"?: string,"label"?: string | null,"last_used_at"?: string | null,"recipient_id": string,"revoked_at"?: string | null,"token_hash": string,"use_count"?: number
                  }
                  Update: {
                    "created_at"?: string,"expires_at"?: string | null,"id"?: string,"label"?: string | null,"last_used_at"?: string | null,"recipient_id"?: string,"revoked_at"?: string | null,"token_hash"?: string,"use_count"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "access_links_recipient_id_fkey"
      columns: ["recipient_id"]
isOneToOne: false
      referencedRelation: "recipients"
      referencedColumns: ["id"]
    }
                  ]
                },"gift_claims": {
                  Row: {
                    "claimed_at": string,"gift_id": string,"id": string,"note": string | null,"recipient_id": string,"redeemed_at": string | null,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "claimed_at"?: string,"gift_id": string,"id"?: string,"note"?: string | null,"recipient_id": string,"redeemed_at"?: string | null,"status"?: string
                  }
                  Update: {
                    "claimed_at"?: string,"gift_id"?: string,"id"?: string,"note"?: string | null,"recipient_id"?: string,"redeemed_at"?: string | null,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "gift_claims_recipient_id_fkey"
      columns: ["recipient_id"]
isOneToOne: false
      referencedRelation: "recipients"
      referencedColumns: ["id"]
    }
                  ]
                },"gift_definitions": {
                  Row: {
                    "available_from_day": number,"code": string,"description": Json,"id": string,"kind": string,"placeholder": boolean,"redeem": string | null,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "available_from_day": number,"code": string,"description"?: Json,"id": string,"kind": string,"placeholder"?: boolean,"redeem"?: string | null,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "available_from_day"?: number,"code"?: string,"description"?: Json,"id"?: string,"kind"?: string,"placeholder"?: boolean,"redeem"?: string | null,"title"?: string,"updated_at"?: string
                  }
                  Relationships: []
                },"recipients": {
                  Row: {
                    "created_at": string,"display_name": string,"id": string,"slug": string,"welcomed_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"display_name": string,"id"?: string,"slug": string,"welcomed_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"display_name"?: string,"id"?: string,"slug"?: string,"welcomed_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"site_copy": {
                  Row: {
                    "copy": Json,"id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "copy": Json,"id"?: string,"updated_at"?: string
                  }
                  Update: {
                    "copy"?: Json,"id"?: string,"updated_at"?: string
                  }
                  Relationships: []
                },"sessions": {
                  Row: {
                    "access_link_id": string | null,"created_at": string,"expires_at": string,"id": string,"last_seen_at": string,"recipient_id": string,"revoked_at": string | null,"token_hash": string,"user_agent": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "access_link_id"?: string | null,"created_at"?: string,"expires_at": string,"id"?: string,"last_seen_at"?: string,"recipient_id": string,"revoked_at"?: string | null,"token_hash": string,"user_agent"?: string | null
                  }
                  Update: {
                    "access_link_id"?: string | null,"created_at"?: string,"expires_at"?: string,"id"?: string,"last_seen_at"?: string,"recipient_id"?: string,"revoked_at"?: string | null,"token_hash"?: string,"user_agent"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "sessions_access_link_id_fkey"
      columns: ["access_link_id"]
isOneToOne: false
      referencedRelation: "access_links"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "sessions_recipient_id_fkey"
      columns: ["recipient_id"]
isOneToOne: false
      referencedRelation: "recipients"
      referencedColumns: ["id"]
    }
                  ]
                },"surprise_definitions": {
                  Row: {
                    "content": Json,"day": number,"extras": Json,"hint": string | null,"id": string,"placeholder": boolean,"subtitle": string | null,"title": string,"type": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "content": Json,"day": number,"extras"?: Json,"hint"?: string | null,"id": string,"placeholder"?: boolean,"subtitle"?: string | null,"title": string,"type": string,"updated_at"?: string
                  }
                  Update: {
                    "content"?: Json,"day"?: number,"extras"?: Json,"hint"?: string | null,"id"?: string,"placeholder"?: boolean,"subtitle"?: string | null,"title"?: string,"type"?: string,"updated_at"?: string
                  }
                  Relationships: []
                },"surprise_progress": {
                  Row: {
                    "first_opened_at": string,"last_opened_at": string,"open_count": number,"recipient_id": string,"surprise_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "first_opened_at"?: string,"last_opened_at"?: string,"open_count"?: number,"recipient_id": string,"surprise_id": string
                  }
                  Update: {
                    "first_opened_at"?: string,"last_opened_at"?: string,"open_count"?: number,"recipient_id"?: string,"surprise_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "surprise_progress_recipient_id_fkey"
      columns: ["recipient_id"]
isOneToOne: false
      referencedRelation: "recipients"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "claim_gift":
{ Args: { "p_gift_id": string,"p_recipient_id": string }; Returns: {
              "claim_id": string,"claimed_at": string,"newly_claimed": boolean,"status": string
            }[]
                           },
"issue_access_link":
{ Args: { "p_label"?: string,"p_recipient_slug": string,"p_revoke_others"?: boolean,"p_token_hash": string }; Returns: string
                           },
"mark_surprise_opened":
{ Args: { "p_recipient_id": string,"p_surprise_id": string }; Returns: {
              "first_opened_at": string,"open_count": number
            }[]
                           },
"mark_welcomed":
{ Args: { "p_recipient_id": string }; Returns: undefined
                           },
"open_session":
{ Args: { "p_expires_at": string,"p_session_hash": string,"p_token_hash": string,"p_user_agent"?: string }; Returns: string
                           },
"resolve_session":
{ Args: { "p_session_hash": string }; Returns: {
              "display_name": string,"recipient_id": string,"welcomed_at": string
            }[]
                           },
"revoke_access":
{ Args: { "p_recipient_slug": string }; Returns: number
                           },
"revoke_session":
{ Args: { "p_session_hash": string }; Returns: undefined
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

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
