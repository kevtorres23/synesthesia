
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
            "album": {
                  Row: {
                    "artist": string,"compare_at_price_cents": number | null,"cover_path": string,"created_at": string,"description": string,"genre_id": number,"id": number,"price_cents": number,"title": string,"year": number
                  }
                  ComputedFields: never
                  Insert: {
                    "artist": string,"compare_at_price_cents"?: number | null,"cover_path": string,"created_at"?: string,"description": string,"genre_id": number,"id"?: number,"price_cents": number,"title": string,"year": number
                  }
                  Update: {
                    "artist"?: string,"compare_at_price_cents"?: number | null,"cover_path"?: string,"created_at"?: string,"description"?: string,"genre_id"?: number,"id"?: number,"price_cents"?: number,"title"?: string,"year"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "album_genre_id_fkey"
      columns: ["genre_id"]
isOneToOne: false
      referencedRelation: "genre"
      referencedColumns: ["id"]
    }
                  ]
                },"album_style": {
                  Row: {
                    "album_id": number,"created_at": string,"id": number,"style_id": number
                  }
                  ComputedFields: never
                  Insert: {
                    "album_id": number,"created_at"?: string,"id"?: number,"style_id": number
                  }
                  Update: {
                    "album_id"?: number,"created_at"?: string,"id"?: number,"style_id"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "album_style_album_id_fkey"
      columns: ["album_id"]
isOneToOne: false
      referencedRelation: "album"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "album_style_style_id_fkey"
      columns: ["style_id"]
isOneToOne: false
      referencedRelation: "style"
      referencedColumns: ["id"]
    }
                  ]
                },"collection": {
                  Row: {
                    "album_id": number,"created_at": string,"id": number,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "album_id": number,"created_at"?: string,"id"?: number,"user_id": string
                  }
                  Update: {
                    "album_id"?: number,"created_at"?: string,"id"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "collection_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profile"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "collections_album_id_fkey"
      columns: ["album_id"]
isOneToOne: false
      referencedRelation: "album"
      referencedColumns: ["id"]
    }
                  ]
                },"favorite_genre": {
                  Row: {
                    "created_at": string,"genre_id": number,"id": number,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"genre_id": number,"id"?: number,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"genre_id"?: number,"id"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "favorite_genre_genre_id_fkey"
      columns: ["genre_id"]
isOneToOne: false
      referencedRelation: "genre"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "favorite_genre_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profile"
      referencedColumns: ["id"]
    }
                  ]
                },"genre": {
                  Row: {
                    "created_at": string,"id": number,"name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: number,"name": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: number,"name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"order_item": {
                  Row: {
                    "album_id": number,"created_at": string,"format": string,"id": number,"order_id": number,"quantity": number,"unit_price_cents": number
                  }
                  ComputedFields: never
                  Insert: {
                    "album_id": number,"created_at"?: string,"format": string,"id"?: number,"order_id": number,"quantity": number,"unit_price_cents": number
                  }
                  Update: {
                    "album_id"?: number,"created_at"?: string,"format"?: string,"id"?: number,"order_id"?: number,"quantity"?: number,"unit_price_cents"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_item_album_id_fkey"
      columns: ["album_id"]
isOneToOne: false
      referencedRelation: "album"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_item_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"orders": {
                  Row: {
                    "city": string,"country": string,"created_at": string,"id": number,"line_1": string,"line_2": string | null,"name": string,"phone": string,"postal_code": string,"region": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "city": string,"country": string,"created_at"?: string,"id"?: number,"line_1": string,"line_2"?: string | null,"name": string,"phone": string,"postal_code": string,"region": string,"user_id": string
                  }
                  Update: {
                    "city"?: string,"country"?: string,"created_at"?: string,"id"?: number,"line_1"?: string,"line_2"?: string | null,"name"?: string,"phone"?: string,"postal_code"?: string,"region"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "orders_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profile"
      referencedColumns: ["id"]
    }
                  ]
                },"profile": {
                  Row: {
                    "created_at": string,"handle": string,"id": string,"name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"handle": string,"id": string,"name": string
                  }
                  Update: {
                    "created_at"?: string,"handle"?: string,"id"?: string,"name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"shipping_address": {
                  Row: {
                    "city": string,"country": string,"created_at": string,"id": number,"line_1": string,"name": string,"phone": string,"postal_code": string,"region": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "city": string,"country": string,"created_at"?: string,"id"?: number,"line_1": string,"name": string,"phone": string,"postal_code": string,"region": string,"user_id": string
                  }
                  Update: {
                    "city"?: string,"country"?: string,"created_at"?: string,"id"?: number,"line_1"?: string,"name"?: string,"phone"?: string,"postal_code"?: string,"region"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "shipping_address_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profile"
      referencedColumns: ["id"]
    }
                  ]
                },"style": {
                  Row: {
                    "created_at": string,"id": number,"name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: number,"name": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: number,"name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"track": {
                  Row: {
                    "album_id": number,"created_at": string,"duration_seconds": number,"id": number,"position": number,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "album_id": number,"created_at"?: string,"duration_seconds": number,"id"?: number,"position": number,"title": string
                  }
                  Update: {
                    "album_id"?: number,"created_at"?: string,"duration_seconds"?: number,"id"?: number,"position"?: number,"title"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "track_album_id_fkey"
      columns: ["album_id"]
isOneToOne: false
      referencedRelation: "album"
      referencedColumns: ["id"]
    }
                  ]
                },"wishlist_item": {
                  Row: {
                    "album_id": number,"created_at": string,"format": string,"id": number,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "album_id": number,"created_at"?: string,"format": string,"id"?: number,"user_id": string
                  }
                  Update: {
                    "album_id"?: number,"created_at"?: string,"format"?: string,"id"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "wishlist_item_album_id_fkey"
      columns: ["album_id"]
isOneToOne: false
      referencedRelation: "album"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "wishlist_item_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profile"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            [_ in never]: never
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
