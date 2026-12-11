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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      academy_announcements: {
        Row: {
          author_id: string
          body: string
          created_at: string
          delivery_mode: string
          id: string
          image_url: string | null
          is_pinned: boolean
          link: string | null
          replies_locked: boolean
          segment: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body?: string
          created_at?: string
          delivery_mode?: string
          id?: string
          image_url?: string | null
          is_pinned?: boolean
          link?: string | null
          replies_locked?: boolean
          segment?: string
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          delivery_mode?: string
          id?: string
          image_url?: string | null
          is_pinned?: boolean
          link?: string | null
          replies_locked?: boolean
          segment?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      academy_lessons: {
        Row: {
          created_at: string
          id: string
          lesson_title: string
          module_slug: string
          module_title: string
          notes: string
          sort_order: number
          updated_at: string
          video_url: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lesson_title: string
          module_slug: string
          module_title: string
          notes?: string
          sort_order?: number
          updated_at?: string
          video_url: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          lesson_title?: string
          module_slug?: string
          module_title?: string
          notes?: string
          sort_order?: number
          updated_at?: string
          video_url?: string
          visible?: boolean
        }
        Relationships: []
      }
      academy_messages: {
        Row: {
          attachments: Json | null
          body: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          edit_count: number
          edited_at: string | null
          id: string
          is_deleted: boolean
          original_content: string | null
          parent_message_id: string | null
          reply_count: number
          room_slug: string
          seq: number
          user_id: string
          user_name: string
          user_role: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          body: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edit_count?: number
          edited_at?: string | null
          id?: string
          is_deleted?: boolean
          original_content?: string | null
          parent_message_id?: string | null
          reply_count?: number
          room_slug: string
          seq?: number
          user_id: string
          user_name?: string
          user_role?: string
        }
        Update: {
          attachments?: Json | null
          body?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edit_count?: number
          edited_at?: string | null
          id?: string
          is_deleted?: boolean
          original_content?: string | null
          parent_message_id?: string | null
          reply_count?: number
          room_slug?: string
          seq?: number
          user_id?: string
          user_name?: string
          user_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "academy_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_modules: {
        Row: {
          basic_only: boolean
          cover_image_url: string | null
          created_at: string
          id: string
          slug: string
          sort_order: number
          subtitle: string
          title: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          basic_only?: boolean
          cover_image_url?: string | null
          created_at?: string
          id?: string
          slug: string
          sort_order?: number
          subtitle?: string
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          basic_only?: boolean
          cover_image_url?: string | null
          created_at?: string
          id?: string
          slug?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      academy_notification_reads: {
        Row: {
          id: string
          notification_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "academy_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          link_path: string | null
          source_message_id: string | null
          source_pulse_id: string | null
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          link_path?: string | null
          source_message_id?: string | null
          source_pulse_id?: string | null
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          link_path?: string | null
          source_message_id?: string | null
          source_pulse_id?: string | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academy_notifications_source_message_id_fkey"
            columns: ["source_message_id"]
            isOneToOne: false
            referencedRelation: "academy_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_notifications_source_pulse_id_fkey"
            columns: ["source_pulse_id"]
            isOneToOne: false
            referencedRelation: "pulse_spy_events"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_permissions: {
        Row: {
          description: string
          key: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          key: string
        }
        Update: {
          description?: string
          key?: string
        }
        Relationships: []
      }
      academy_role_permissions: {
        Row: {
          permission_key: string
          role_id: string
        }
        ComputedFields: never
        Insert: {
          permission_key: string
          role_id: string
        }
        Update: {
          permission_key?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_role_permissions_permission_key_fkey"
            columns: ["permission_key"]
            isOneToOne: false
            referencedRelation: "academy_permissions"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "academy_role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "academy_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_roles: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      academy_room_reads: {
        Row: {
          last_read_seq: number
          room_slug: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_read_seq?: number
          room_slug: string
          updated_at?: string
          user_id: string
        }
        Update: {
          last_read_seq?: number
          room_slug?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      academy_user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_user_roles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "academy_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_acceptances: {
        Row: {
          accepted_at: string
          agreement_version: string
          id: string
          ip_address: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          agreement_version: string
          id?: string
          ip_address?: string | null
          user_id: string
        }
        Update: {
          accepted_at?: string
          agreement_version?: string
          id?: string
          ip_address?: string | null
          user_id?: string
        }
        Relationships: []
      }
      allowed_signups: {
        Row: {
          added_by: string
          claimed: boolean
          created_at: string
          email: string
          id: string
          stripe_customer_id: string | null
        }
        ComputedFields: never
        Insert: {
          added_by: string
          claimed?: boolean
          created_at?: string
          email: string
          id?: string
          stripe_customer_id?: string | null
        }
        Update: {
          added_by?: string
          claimed?: boolean
          created_at?: string
          email?: string
          id?: string
          stripe_customer_id?: string | null
        }
        Relationships: []
      }
      android_membership_activations: {
        Row: {
          acknowledgement_state: string | null
          created_at: string
          expires_date: string | null
          id: string
          metadata: NonNullable<Json>
          order_id: string | null
          package_name: string
          product_id: string
          purchase_date: string | null
          purchase_token: string
          subscription_state: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledgement_state?: string | null
          created_at?: string
          expires_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string | null
          package_name: string
          product_id: string
          purchase_date?: string | null
          purchase_token: string
          subscription_state?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          acknowledgement_state?: string | null
          created_at?: string
          expires_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string | null
          package_name?: string
          product_id?: string
          purchase_date?: string | null
          purchase_token?: string
          subscription_state?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      approved_plans: {
        Row: {
          account_balance_snapshot: number
          account_level_snapshot: string | null
          approval_status: string
          cash_needed_planned: number
          contracts_planned: number
          created_at: string
          daily_left_snapshot: number | null
          direction: string
          entry_price_planned: number
          id: string
          max_loss_planned: number
          status: string
          stop_price_planned: number | null
          ticker: string | null
          tp1_planned: number | null
          tp2_planned: number | null
          trade_loss_limit_snapshot: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_balance_snapshot: number
          account_level_snapshot?: string | null
          approval_status?: string
          cash_needed_planned: number
          contracts_planned: number
          created_at?: string
          daily_left_snapshot?: number | null
          direction?: string
          entry_price_planned: number
          id?: string
          max_loss_planned: number
          status?: string
          stop_price_planned?: number | null
          ticker?: string | null
          tp1_planned?: number | null
          tp2_planned?: number | null
          trade_loss_limit_snapshot: number
          updated_at?: string
          user_id: string
        }
        Update: {
          account_balance_snapshot?: number
          account_level_snapshot?: string | null
          approval_status?: string
          cash_needed_planned?: number
          contracts_planned?: number
          created_at?: string
          daily_left_snapshot?: number | null
          direction?: string
          entry_price_planned?: number
          id?: string
          max_loss_planned?: number
          status?: string
          stop_price_planned?: number | null
          ticker?: string | null
          tp1_planned?: number | null
          tp2_planned?: number | null
          trade_loss_limit_snapshot?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          id: string
          metadata: Json | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          target_user_id: string
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          target_user_id?: string
        }
        Relationships: []
      }
      balance_adjustments: {
        Row: {
          adjustment_date: string
          amount: number
          created_at: string
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adjustment_date?: string
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          user_id: string
        }
        Update: {
          adjustment_date?: string
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      behavior_stats: {
        Row: {
          avg_trades_per_day: number
          block_rate: number
          id: string
          most_common_block: string | null
          red_day_rate: number
          total_blocks: number
          total_days_tracked: number
          total_red_days: number
          total_trades: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avg_trades_per_day?: number
          block_rate?: number
          id?: string
          most_common_block?: string | null
          red_day_rate?: number
          total_blocks?: number
          total_days_tracked?: number
          total_red_days?: number
          total_trades?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          avg_trades_per_day?: number
          block_rate?: number
          id?: string
          most_common_block?: string | null
          red_day_rate?: number
          total_blocks?: number
          total_days_tracked?: number
          total_red_days?: number
          total_trades?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      broadcast_messages: {
        Row: {
          body: string
          channel: string
          created_at: string
          id: string
          metadata: Json | null
          mode: string
          recipient_type: string
          recipient_user_id: string | null
          sender_id: string
          sent_at: string | null
          status: string
          template_key: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          mode?: string
          recipient_type?: string
          recipient_user_id?: string | null
          sender_id: string
          sent_at?: string | null
          status?: string
          template_key?: string | null
          title: string
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          mode?: string
          recipient_type?: string
          recipient_user_id?: string | null
          sender_id?: string
          sent_at?: string | null
          status?: string
          template_key?: string | null
          title?: string
        }
        Relationships: []
      }
      calendar_posts: {
        Row: {
          caption: string | null
          created_at: string
          created_by: string
          id: string
          image_path: string | null
          image_url: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          created_by: string
          id?: string
          image_path?: string | null
          image_url: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          created_by?: string
          id?: string
          image_path?: string | null
          image_url?: string
        }
        Relationships: []
      }
      chat_mutes: {
        Row: {
          created_at: string
          id: string
          muted_by: string
          muted_until: string
          reason: string | null
          room_slug: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          muted_by: string
          muted_until: string
          reason?: string | null
          room_slug?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          muted_by?: string
          muted_until?: string
          reason?: string | null
          room_slug?: string | null
          user_id?: string
        }
        Relationships: []
      }
      coach_answer_reads: {
        Row: {
          id: string
          read_at: string
          reply_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          read_at?: string
          reply_id: string
          user_id: string
        }
        Update: {
          id?: string
          read_at?: string
          reply_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_answer_reads_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "coach_ticket_replies"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_requests: {
        Row: {
          category: string
          created_at: string
          id: string
          message: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          message: string
          status?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          message?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_ticket_replies: {
        Row: {
          body: string
          created_at: string
          id: string
          is_admin: boolean
          ticket_id: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_admin?: boolean
          ticket_id: string
          user_id: string
          user_name?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_admin?: boolean
          ticket_id?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_ticket_replies_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "coach_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_tickets: {
        Row: {
          category: string
          created_at: string
          id: string
          question: string
          screenshot_url: string | null
          status: string
          updated_at: string
          urgency: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          question: string
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          urgency?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          question?: string
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          urgency?: string
          user_id?: string
        }
        Relationships: []
      }
      content_reports: {
        Row: {
          created_at: string
          id: string
          message_id: string | null
          message_snapshot: string | null
          reason: string
          reported_user_id: string | null
          reporter_id: string
          resolved_at: string | null
          resolved_by: string | null
          room_slug: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id?: string | null
          message_snapshot?: string | null
          reason?: string
          reported_user_id?: string | null
          reporter_id: string
          resolved_at?: string | null
          resolved_by?: string | null
          room_slug?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string | null
          message_snapshot?: string | null
          reason?: string
          reported_user_id?: string | null
          reporter_id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          room_slug?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_reports_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "academy_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_briefs: {
        Row: {
          brief_date: string
          created_at: string
          events: NonNullable<Json>
          id: string
          items: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief_date: string
          created_at?: string
          events?: NonNullable<Json>
          id?: string
          items?: NonNullable<Json>
          user_id: string
        }
        Update: {
          brief_date?: string
          created_at?: string
          events?: NonNullable<Json>
          id?: string
          items?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      daily_checkin_responses: {
        Row: {
          created_at: string
          date: string
          id: string
          prompt_key: string
          response: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          id?: string
          prompt_key: string
          response?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          prompt_key?: string
          response?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_memory: {
        Row: {
          account_balance: number
          created_at: string
          date: string
          final_vault_status: string
          id: string
          risk_mode: string
          risk_used: number
          session_paused: boolean
          trades_blocked: number
          trades_taken: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_balance?: number
          created_at?: string
          date?: string
          final_vault_status?: string
          id?: string
          risk_mode?: string
          risk_used?: number
          session_paused?: boolean
          trades_blocked?: number
          trades_taken?: number
          user_id: string
        }
        Update: {
          account_balance?: number
          created_at?: string
          date?: string
          final_vault_status?: string
          id?: string
          risk_mode?: string
          risk_used?: number
          session_paused?: boolean
          trades_blocked?: number
          trades_taken?: number
          user_id?: string
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          created_at: string
          id: string
          last_seen_at: string
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_seen_at?: string
          platform?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_seen_at?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dm_messages: {
        Row: {
          attachments: Json | null
          body: string
          created_at: string
          id: string
          read_at: string | null
          sender_id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          body: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id: string
          thread_id: string
        }
        Update: {
          attachments?: Json | null
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "dm_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_threads: {
        Row: {
          admin_id: string | null
          created_at: string
          id: string
          inbox_item_id: string | null
          last_message_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          created_at?: string
          id?: string
          inbox_item_id?: string | null
          last_message_at?: string
          user_id: string
        }
        Update: {
          admin_id?: string | null
          created_at?: string
          id?: string
          inbox_item_id?: string | null
          last_message_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_threads_inbox_item_id_fkey"
            columns: ["inbox_item_id"]
            isOneToOne: false
            referencedRelation: "inbox_items"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flags: {
        Row: {
          enabled: boolean
          id: string
          label: string
          page_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: string
          label: string
          page_key: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          id?: string
          label?: string
          page_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      inbox_dismissals: {
        Row: {
          dismissed_at: string
          inbox_item_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          dismissed_at?: string
          inbox_item_id: string
          user_id: string
        }
        Update: {
          dismissed_at?: string
          inbox_item_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inbox_dismissals_inbox_item_id_fkey"
            columns: ["inbox_item_id"]
            isOneToOne: false
            referencedRelation: "inbox_items"
            referencedColumns: ["id"]
          },
        ]
      }
      inbox_items: {
        Row: {
          body: string
          created_at: string
          dm_thread_id: string | null
          id: string
          link: string | null
          pinned: boolean
          read_at: string | null
          sender_id: string | null
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          dm_thread_id?: string | null
          id?: string
          link?: string | null
          pinned?: boolean
          read_at?: string | null
          sender_id?: string | null
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          dm_thread_id?: string | null
          id?: string
          link?: string | null
          pinned?: boolean
          read_at?: string | null
          sender_id?: string | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inbox_items_dm_thread_id_fkey"
            columns: ["dm_thread_id"]
            isOneToOne: false
            referencedRelation: "dm_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      instant_answers: {
        Row: {
          answer: string
          created_at: string
          id: string
          question: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          question: string
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          question?: string
          user_id?: string
        }
        Relationships: []
      }
      ios_membership_activations: {
        Row: {
          app_account_token: string | null
          created_at: string
          environment: string | null
          expires_date: string | null
          id: string
          metadata: NonNullable<Json>
          original_transaction_id: string
          ownership_type: string | null
          product_id: string
          purchase_date: string | null
          transaction_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_account_token?: string | null
          created_at?: string
          environment?: string | null
          expires_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          original_transaction_id: string
          ownership_type?: string | null
          product_id: string
          purchase_date?: string | null
          transaction_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          app_account_token?: string | null
          created_at?: string
          environment?: string | null
          expires_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          original_transaction_id?: string
          ownership_type?: string | null
          product_id?: string
          purchase_date?: string | null
          transaction_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          biggest_mistake: string
          created_at: string
          entry_date: string
          followed_rules: boolean
          id: string
          lesson: string
          ticker: string | null
          user_id: string
          what_happened: string
        }
        ComputedFields: never
        Insert: {
          biggest_mistake?: string
          created_at?: string
          entry_date?: string
          followed_rules?: boolean
          id?: string
          lesson?: string
          ticker?: string | null
          user_id: string
          what_happened?: string
        }
        Update: {
          biggest_mistake?: string
          created_at?: string
          entry_date?: string
          followed_rules?: boolean
          id?: string
          lesson?: string
          ticker?: string | null
          user_id?: string
          what_happened?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "academy_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      link_previews: {
        Row: {
          description: string | null
          favicon: string | null
          fetched_at: string
          image: string | null
          site_name: string | null
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          favicon?: string | null
          fetched_at?: string
          image?: string | null
          site_name?: string | null
          title?: string | null
          url: string
        }
        Update: {
          description?: string | null
          favicon?: string | null
          fetched_at?: string
          image?: string | null
          site_name?: string | null
          title?: string | null
          url?: string
        }
        Relationships: []
      }
      live_session_attendance: {
        Row: {
          clicked_at: string
          id: string
          session_id: string | null
          session_title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          session_id?: string | null
          session_title?: string
          user_id: string
        }
        Update: {
          clicked_at?: string
          id?: string
          session_id?: string | null
          session_title?: string
          user_id?: string
        }
        Relationships: []
      }
      live_sessions: {
        Row: {
          created_at: string
          created_by: string | null
          description: string
          duration_minutes: number
          id: string
          is_manual_live: boolean
          is_replay: boolean
          join_url: string
          replay_url: string | null
          session_date: string
          session_type: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string
          duration_minutes?: number
          id?: string
          is_manual_live?: boolean
          is_replay?: boolean
          join_url?: string
          replay_url?: string | null
          session_date: string
          session_type?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string
          duration_minutes?: number
          id?: string
          is_manual_live?: boolean
          is_replay?: boolean
          join_url?: string
          replay_url?: string | null
          session_date?: string
          session_type?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      market_earnings: {
        Row: {
          date: string
          eps_actual: number | null
          eps_estimate: number | null
          fetched_at: string
          hour: string | null
          id: string
          quarter: number | null
          revenue_actual: number | null
          revenue_estimate: number | null
          symbol: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          date: string
          eps_actual?: number | null
          eps_estimate?: number | null
          fetched_at?: string
          hour?: string | null
          id: string
          quarter?: number | null
          revenue_actual?: number | null
          revenue_estimate?: number | null
          symbol: string
          year?: number | null
        }
        Update: {
          date?: string
          eps_actual?: number | null
          eps_estimate?: number | null
          fetched_at?: string
          hour?: string | null
          id?: string
          quarter?: number | null
          revenue_actual?: number | null
          revenue_estimate?: number | null
          symbol?: string
          year?: number | null
        }
        Relationships: []
      }
      market_events: {
        Row: {
          actual: number | null
          country: string
          date: string
          estimate: number | null
          event_name: string
          fetched_at: string
          id: string
          impact: string
          prev: number | null
          time_et: string | null
          unit: string | null
        }
        ComputedFields: never
        Insert: {
          actual?: number | null
          country?: string
          date: string
          estimate?: number | null
          event_name: string
          fetched_at?: string
          id: string
          impact?: string
          prev?: number | null
          time_et?: string | null
          unit?: string | null
        }
        Update: {
          actual?: number | null
          country?: string
          date?: string
          estimate?: number | null
          event_name?: string
          fetched_at?: string
          id?: string
          impact?: string
          prev?: number | null
          time_et?: string | null
          unit?: string | null
        }
        Relationships: []
      }
      member_conversations: {
        Row: {
          id: string
          last_message: string | null
          last_sender_id: string | null
          member_a: string
          member_b: string
          read_a_at: string | null
          read_b_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_message?: string | null
          last_sender_id?: string | null
          member_a: string
          member_b: string
          read_a_at?: string | null
          read_b_at?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          last_message?: string | null
          last_sender_id?: string | null
          member_a?: string
          member_b?: string
          read_a_at?: string | null
          read_b_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      member_friendships: {
        Row: {
          accepted: boolean
          created_at: string
          member_a: string
          member_b: string
          requested_by: string
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean
          created_at?: string
          member_a: string
          member_b: string
          requested_by: string
        }
        Update: {
          accepted?: boolean
          created_at?: string
          member_a?: string
          member_b?: string
          requested_by?: string
        }
        Relationships: []
      }
      member_message_blocks: {
        Row: {
          blocked_id: string
          blocker_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
        }
        Relationships: []
      }
      member_messages: {
        Row: {
          attachments: NonNullable<Json>
          body: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body: string
          conversation_id: string
          created_at?: string
          id: string
          sender_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "member_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      member_space_deliveries: {
        Row: {
          created_at: string
          day: string
          slot: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          slot: string
          user_id: string
        }
        Update: {
          created_at?: string
          day?: string
          slot?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_space_deliveries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "member_spaces"
            referencedColumns: ["user_id"]
          },
        ]
      }
      member_spaces: {
        Row: {
          afternoon: string
          enabled: boolean
          morning: string
          notes: string
          rules: string[]
          timezone: string
          updated_at: string
          user_id: string
          weekdays_only: boolean
        }
        ComputedFields: never
        Insert: {
          afternoon?: string
          enabled?: boolean
          morning?: string
          notes?: string
          rules?: string[]
          timezone?: string
          updated_at?: string
          user_id: string
          weekdays_only?: boolean
        }
        Update: {
          afternoon?: string
          enabled?: boolean
          morning?: string
          notes?: string
          rules?: string[]
          timezone?: string
          updated_at?: string
          user_id?: string
          weekdays_only?: boolean
        }
        Relationships: []
      }
      message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "academy_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_report: {
        Row: {
          avg_risk_per_trade: number
          avg_trades_per_day: number
          block_rate: number
          created_at: string
          days_traded: number
          green_days: number
          id: string
          insight_text: string | null
          mode_fit: string | null
          most_common_block_reason: string | null
          period_end: string
          period_start: string
          red_days: number
          risk_saved: number
          risk_used: number
          stability_score: number
          trades_blocked: number
          trades_taken: number
          user_id: string
          yellow_days: number
        }
        ComputedFields: never
        Insert: {
          avg_risk_per_trade?: number
          avg_trades_per_day?: number
          block_rate?: number
          created_at?: string
          days_traded?: number
          green_days?: number
          id?: string
          insight_text?: string | null
          mode_fit?: string | null
          most_common_block_reason?: string | null
          period_end: string
          period_start: string
          red_days?: number
          risk_saved?: number
          risk_used?: number
          stability_score?: number
          trades_blocked?: number
          trades_taken?: number
          user_id: string
          yellow_days?: number
        }
        Update: {
          avg_risk_per_trade?: number
          avg_trades_per_day?: number
          block_rate?: number
          created_at?: string
          days_traded?: number
          green_days?: number
          id?: string
          insight_text?: string | null
          mode_fit?: string | null
          most_common_block_reason?: string | null
          period_end?: string
          period_start?: string
          red_days?: number
          risk_saved?: number
          risk_used?: number
          stability_score?: number
          trades_blocked?: number
          trades_taken?: number
          user_id?: string
          yellow_days?: number
        }
        Relationships: []
      }
      notification_log: {
        Row: {
          body: string
          created_at: string
          id: string
          seen: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          seen?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          seen?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_push_dispatches: {
        Row: {
          created_at: string
          delivered_at: string | null
          notification_id: string
          sent_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_at?: string | null
          notification_id: string
          sent_count?: number
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          notification_id?: string
          sent_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "notification_push_dispatches_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: true
            referencedRelation: "academy_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_push_jobs: {
        Row: {
          attempts: number
          available_at: string
          claim_token: string | null
          created_at: string
          device_id: string
          finished_at: string | null
          id: string
          last_error: string | null
          lease_until: string | null
          notification_id: string
          state: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          available_at?: string
          claim_token?: string | null
          created_at?: string
          device_id: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          lease_until?: string | null
          notification_id: string
          state?: string
          user_id: string
        }
        Update: {
          attempts?: number
          available_at?: string
          claim_token?: string | null
          created_at?: string
          device_id?: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          lease_until?: string | null
          notification_id?: string
          state?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_push_jobs_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "device_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_push_jobs_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "academy_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_state: {
        Row: {
          claimed_role: boolean
          created_at: string
          first_lesson_completed: boolean
          first_lesson_started: boolean
          intro_posted: boolean
          role_level: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claimed_role?: boolean
          created_at?: string
          first_lesson_completed?: boolean
          first_lesson_started?: boolean
          intro_posted?: boolean
          role_level?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          claimed_role?: boolean
          created_at?: string
          first_lesson_completed?: boolean
          first_lesson_started?: boolean
          intro_posted?: boolean
          role_level?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pinned_messages: {
        Row: {
          message_id: string
          pinned_at: string
          pinned_by: string
          room_slug: string
        }
        ComputedFields: never
        Insert: {
          message_id: string
          pinned_at?: string
          pinned_by: string
          room_slug: string
        }
        Update: {
          message_id?: string
          pinned_at?: string
          pinned_by?: string
          room_slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "pinned_messages_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "academy_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      playbook_chapters: {
        Row: {
          action_payload: NonNullable<Json>
          action_type: string
          checkpoint_json: NonNullable<Json>
          created_at: string
          id: string
          minutes_estimate: number
          order_index: number
          pdf_page_end: number
          pdf_page_start: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_payload?: NonNullable<Json>
          action_type?: string
          checkpoint_json?: NonNullable<Json>
          created_at?: string
          id?: string
          minutes_estimate?: number
          order_index?: number
          pdf_page_end?: number
          pdf_page_start?: number
          title: string
          updated_at?: string
        }
        Update: {
          action_payload?: NonNullable<Json>
          action_type?: string
          checkpoint_json?: NonNullable<Json>
          created_at?: string
          id?: string
          minutes_estimate?: number
          order_index?: number
          pdf_page_end?: number
          pdf_page_start?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      playbook_notes: {
        Row: {
          chapter_id: string
          note_text: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          note_text?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          chapter_id?: string
          note_text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "playbook_notes_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "playbook_chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      playbook_progress: {
        Row: {
          chapter_id: string
          checkpoint_passed: boolean
          checkpoint_score: number
          completed_at: string | null
          last_page_viewed: number
          status: string
          time_in_reader_seconds: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          checkpoint_passed?: boolean
          checkpoint_score?: number
          completed_at?: string | null
          last_page_viewed?: number
          status?: string
          time_in_reader_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          chapter_id?: string
          checkpoint_passed?: boolean
          checkpoint_score?: number
          completed_at?: string | null
          last_page_viewed?: number
          status?: string
          time_in_reader_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "playbook_progress_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "playbook_chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      post_signal: {
        Row: {
          created_at: string
          id: string
          post_id: string | null
          severity: string
          signal_type: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id?: string | null
          severity?: string
          signal_type: string
          source: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string | null
          severity?: string
          signal_type?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      pre_trade_checks: {
        Row: {
          can_trade: boolean
          created_at: string
          daily_loss_remaining: number
          discipline_score: number
          id: string
          is_cleared: boolean
          max_risk_allowed: number
          planned_risk: number
          trades_remaining: number
          user_id: string
          violation_reason: string | null
        }
        ComputedFields: never
        Insert: {
          can_trade: boolean
          created_at?: string
          daily_loss_remaining: number
          discipline_score: number
          id?: string
          is_cleared: boolean
          max_risk_allowed: number
          planned_risk: number
          trades_remaining: number
          user_id: string
          violation_reason?: string | null
        }
        Update: {
          can_trade?: boolean
          created_at?: string
          daily_loss_remaining?: number
          discipline_score?: number
          id?: string
          is_cleared?: boolean
          max_risk_allowed?: number
          planned_risk?: number
          trades_remaining?: number
          user_id?: string
          violation_reason?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          academy_experience: string
          access_status: string
          account_balance: number
          ai_focus_cache: Json | null
          avatar_url: string | null
          banner_url: string | null
          bio: string
          created_at: string
          default_trading_style: string
          discipline_score: number
          discipline_status: string
          display_name: string | null
          email: string | null
          first_lesson_started: boolean
          getting_started_dismissed: boolean
          id: string
          initialized_at: string | null
          intro_posted: boolean
          is_banned: boolean
          last_seen_at: string | null
          market_type: string
          onboarding_completed: boolean
          phone_number: string | null
          profile_completed: boolean
          role_level: string
          social_instagram: string | null
          social_tiktok: string | null
          social_twitter: string | null
          social_youtube: string | null
          timezone: string
          trading_goal: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          academy_experience?: string
          access_status?: string
          account_balance?: number
          ai_focus_cache?: Json | null
          avatar_url?: string | null
          banner_url?: string | null
          bio?: string
          created_at?: string
          default_trading_style?: string
          discipline_score?: number
          discipline_status?: string
          display_name?: string | null
          email?: string | null
          first_lesson_started?: boolean
          getting_started_dismissed?: boolean
          id?: string
          initialized_at?: string | null
          intro_posted?: boolean
          is_banned?: boolean
          last_seen_at?: string | null
          market_type?: string
          onboarding_completed?: boolean
          phone_number?: string | null
          profile_completed?: boolean
          role_level?: string
          social_instagram?: string | null
          social_tiktok?: string | null
          social_twitter?: string | null
          social_youtube?: string | null
          timezone?: string
          trading_goal?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          academy_experience?: string
          access_status?: string
          account_balance?: number
          ai_focus_cache?: Json | null
          avatar_url?: string | null
          banner_url?: string | null
          bio?: string
          created_at?: string
          default_trading_style?: string
          discipline_score?: number
          discipline_status?: string
          display_name?: string | null
          email?: string | null
          first_lesson_started?: boolean
          getting_started_dismissed?: boolean
          id?: string
          initialized_at?: string | null
          intro_posted?: boolean
          is_banned?: boolean
          last_seen_at?: string | null
          market_type?: string
          onboarding_completed?: boolean
          phone_number?: string | null
          profile_completed?: boolean
          role_level?: string
          social_instagram?: string | null
          social_tiktok?: string | null
          social_twitter?: string | null
          social_youtube?: string | null
          timezone?: string
          trading_goal?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      pulse_config: {
        Row: {
          delivery_hash: string | null
          enabled: boolean
          id: boolean
          started_at: string
        }
        ComputedFields: never
        Insert: {
          delivery_hash?: string | null
          enabled?: boolean
          id?: boolean
          started_at?: string
        }
        Update: {
          delivery_hash?: string | null
          enabled?: boolean
          id?: boolean
          started_at?: string
        }
        Relationships: []
      }
      pulse_events: {
        Row: {
          at: number
          body: NonNullable<Json>
          created_at: string
          id: string
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          at: number
          body: NonNullable<Json>
          created_at?: string
          id: string
          timeframe: number
        }
        Update: {
          at?: number
          body?: NonNullable<Json>
          created_at?: string
          id?: string
          timeframe?: number
        }
        Relationships: []
      }
      pulse_image_archive: {
        Row: {
          archived_at: string
          captured_at: number
          content_type: string
          event_id: string
          image_id: string
          png: string
          provenance: NonNullable<Json>
          sha256: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          captured_at: number
          content_type?: string
          event_id: string
          image_id: string
          png: string
          provenance: NonNullable<Json>
          sha256: string
        }
        Update: {
          archived_at?: string
          captured_at?: number
          content_type?: string
          event_id?: string
          image_id?: string
          png?: string
          provenance?: NonNullable<Json>
          sha256?: string
        }
        Relationships: []
      }
      pulse_image_archive_checks: {
        Row: {
          checked_at: string
          failure: string | null
          image_id: string
          retry_at: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          failure?: string | null
          image_id: string
          retry_at?: string
        }
        Update: {
          checked_at?: string
          failure?: string | null
          image_id?: string
          retry_at?: string
        }
        Relationships: []
      }
      pulse_incidents: {
        Row: {
          id: number
          kind: string
          message: string
          opened_at: string
          resolved_at: string | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          id?: never
          kind: string
          message: string
          opened_at?: string
          resolved_at?: string | null
          timeframe: number
        }
        Update: {
          id?: never
          kind?: string
          message?: string
          opened_at?: string
          resolved_at?: string | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_liquidity_state: {
        Row: {
          above: number | null
          attempted_at: string | null
          below: number | null
          captured_at: number | null
          checked_at: string | null
          enabled: boolean
          failure: string | null
          image_id: string | null
          lease: string | null
          quote_at: number | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          above?: number | null
          attempted_at?: string | null
          below?: number | null
          captured_at?: number | null
          checked_at?: string | null
          enabled?: boolean
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          quote_at?: number | null
          timeframe: number
        }
        Update: {
          above?: number | null
          attempted_at?: string | null
          below?: number | null
          captured_at?: number | null
          checked_at?: string | null
          enabled?: boolean
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          quote_at?: number | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_market_liquidity_state: {
        Row: {
          above: number | null
          attempted_at: string | null
          below: number | null
          captured_at: number | null
          checked_at: string | null
          enabled: boolean
          failure: string | null
          image_id: string | null
          lease: string | null
          quote_at: number | null
          retained: boolean
          symbol: string
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          above?: number | null
          attempted_at?: string | null
          below?: number | null
          captured_at?: number | null
          checked_at?: string | null
          enabled?: boolean
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          quote_at?: number | null
          retained?: boolean
          symbol: string
          timeframe: number
        }
        Update: {
          above?: number | null
          attempted_at?: string | null
          below?: number | null
          captured_at?: number | null
          checked_at?: string | null
          enabled?: boolean
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          quote_at?: number | null
          retained?: boolean
          symbol?: string
          timeframe?: number
        }
        Relationships: []
      }
      pulse_qqq_incidents: {
        Row: {
          id: number
          kind: string
          message: string
          opened_at: string
          resolved_at: string | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          id?: never
          kind: string
          message: string
          opened_at?: string
          resolved_at?: string | null
          timeframe: number
        }
        Update: {
          id?: never
          kind?: string
          message?: string
          opened_at?: string
          resolved_at?: string | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_qqq_status: {
        Row: {
          alert_expires_at: string | null
          at: number
          price: number | null
          received_at: string | null
          timeframe: number
          zones: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe: number
          zones?: NonNullable<Json>
        }
        Update: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe?: number
          zones?: NonNullable<Json>
        }
        Relationships: []
      }
      pulse_qqq_streams: {
        Row: {
          last_at: number
          revision: number
          snapshot: Json | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe: number
        }
        Update: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_qqq_zone_states: {
        Row: {
          body: NonNullable<Json>
          timeframe: number
          updated_at: string
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          body: NonNullable<Json>
          timeframe: number
          updated_at?: string
          zone_id: string
        }
        Update: {
          body?: NonNullable<Json>
          timeframe?: number
          updated_at?: string
          zone_id?: string
        }
        Relationships: []
      }
      pulse_spy_captures: {
        Row: {
          attempts: number
          captured_at: number | null
          context: string
          created_at: string
          event_id: string
          evidence: NonNullable<Json>
          failure: string | null
          image_id: string | null
          lease: string | null
          lease_until: string | null
          refresh_attempts: number
          refresh_quote_at: number | null
          retry_at: string
          started_at: string | null
          state: string
          timing: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          captured_at?: number | null
          context?: string
          created_at?: string
          event_id: string
          evidence?: NonNullable<Json>
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          lease_until?: string | null
          refresh_attempts?: number
          refresh_quote_at?: number | null
          retry_at?: string
          started_at?: string | null
          state?: string
          timing?: NonNullable<Json>
        }
        Update: {
          attempts?: number
          captured_at?: number | null
          context?: string
          created_at?: string
          event_id?: string
          evidence?: NonNullable<Json>
          failure?: string | null
          image_id?: string | null
          lease?: string | null
          lease_until?: string | null
          refresh_attempts?: number
          refresh_quote_at?: number | null
          retry_at?: string
          started_at?: string | null
          state?: string
          timing?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "pulse_spy_captures_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "pulse_spy_events"
            referencedColumns: ["id"]
          },
        ]
      }
      pulse_spy_config: {
        Row: {
          capture_checked_at: string | null
          capture_connected: boolean
          capture_enabled: boolean
          capture_image_key: string | null
          capture_lease: string | null
          capture_lease_until: string | null
          enabled: boolean
          id: boolean
          member_symbol: string
          qqq_enabled: boolean
          started_at: string
          worker_hash: string | null
        }
        ComputedFields: never
        Insert: {
          capture_checked_at?: string | null
          capture_connected?: boolean
          capture_enabled?: boolean
          capture_image_key?: string | null
          capture_lease?: string | null
          capture_lease_until?: string | null
          enabled?: boolean
          id?: boolean
          member_symbol?: string
          qqq_enabled?: boolean
          started_at?: string
          worker_hash?: string | null
        }
        Update: {
          capture_checked_at?: string | null
          capture_connected?: boolean
          capture_enabled?: boolean
          capture_image_key?: string | null
          capture_lease?: string | null
          capture_lease_until?: string | null
          enabled?: boolean
          id?: boolean
          member_symbol?: string
          qqq_enabled?: boolean
          started_at?: string
          worker_hash?: string | null
        }
        Relationships: []
      }
      pulse_spy_events: {
        Row: {
          at: number
          body: NonNullable<Json>
          created_at: string
          id: string
          timeframe: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          at: number
          body: NonNullable<Json>
          created_at?: string
          id: string
          timeframe: number
          updated_at?: string
        }
        Update: {
          at?: number
          body?: NonNullable<Json>
          created_at?: string
          id?: string
          timeframe?: number
          updated_at?: string
        }
        Relationships: []
      }
      pulse_spy_incidents: {
        Row: {
          id: number
          kind: string
          message: string
          opened_at: string
          resolved_at: string | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          id?: never
          kind: string
          message: string
          opened_at?: string
          resolved_at?: string | null
          timeframe: number
        }
        Update: {
          id?: never
          kind?: string
          message?: string
          opened_at?: string
          resolved_at?: string | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_spy_reactions: {
        Row: {
          created_at: string
          emoji: string
          event_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          event_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          event_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pulse_spy_reactions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "pulse_spy_events"
            referencedColumns: ["id"]
          },
        ]
      }
      pulse_spy_snapshot_charts: {
        Row: {
          captured_at: number
          expires_at: string
          image_id: string
          liquidity_captured_at: number | null
          liquidity_image_id: string | null
          quote_at: number
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          captured_at: number
          expires_at: string
          image_id: string
          liquidity_captured_at?: number | null
          liquidity_image_id?: string | null
          quote_at: number
          timeframe: number
        }
        Update: {
          captured_at?: number
          expires_at?: string
          image_id?: string
          liquidity_captured_at?: number | null
          liquidity_image_id?: string | null
          quote_at?: number
          timeframe?: number
        }
        Relationships: []
      }
      pulse_spy_status: {
        Row: {
          alert_expires_at: string | null
          at: number
          price: number | null
          received_at: string | null
          timeframe: number
          zones: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe: number
          zones?: NonNullable<Json>
        }
        Update: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe?: number
          zones?: NonNullable<Json>
        }
        Relationships: []
      }
      pulse_spy_streams: {
        Row: {
          last_at: number
          revision: number
          snapshot: Json | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe: number
        }
        Update: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_spy_zone_states: {
        Row: {
          body: NonNullable<Json>
          timeframe: number
          updated_at: string
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          body: NonNullable<Json>
          timeframe: number
          updated_at?: string
          zone_id: string
        }
        Update: {
          body?: NonNullable<Json>
          timeframe?: number
          updated_at?: string
          zone_id?: string
        }
        Relationships: []
      }
      pulse_status: {
        Row: {
          alert_expires_at: string | null
          at: number
          price: number | null
          received_at: string | null
          timeframe: number
          zones: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe: number
          zones?: NonNullable<Json>
        }
        Update: {
          alert_expires_at?: string | null
          at?: number
          price?: number | null
          received_at?: string | null
          timeframe?: number
          zones?: NonNullable<Json>
        }
        Relationships: []
      }
      pulse_streams: {
        Row: {
          last_at: number
          revision: number
          snapshot: Json | null
          timeframe: number
        }
        ComputedFields: never
        Insert: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe: number
        }
        Update: {
          last_at?: number
          revision?: number
          snapshot?: Json | null
          timeframe?: number
        }
        Relationships: []
      }
      pulse_zone_states: {
        Row: {
          body: NonNullable<Json>
          timeframe: number
          updated_at: string
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          body: NonNullable<Json>
          timeframe: number
          updated_at?: string
          zone_id: string
        }
        Update: {
          body?: NonNullable<Json>
          timeframe?: number
          updated_at?: string
          zone_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referred_email: string | null
          referred_user_id: string | null
          referrer_user_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id?: string
          status?: string
        }
        Relationships: []
      }
      room_locks: {
        Row: {
          locked_at: string
          locked_by: string
          room_slug: string
        }
        ComputedFields: never
        Insert: {
          locked_at?: string
          locked_by: string
          room_slug: string
        }
        Update: {
          locked_at?: string
          locked_by?: string
          room_slug?: string
        }
        Relationships: []
      }
      stripe_webhook_events: {
        Row: {
          amount: number | null
          checkout_session_id: string | null
          currency: string | null
          email: string | null
          error_message: string | null
          event_type: string
          id: string
          payload_json: NonNullable<Json>
          processed_at: string | null
          received_at: string
          status: string
          stripe_customer_id: string | null
          stripe_event_id: string
          stripe_subscription_id: string | null
          trace_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          checkout_session_id?: string | null
          currency?: string | null
          email?: string | null
          error_message?: string | null
          event_type: string
          id?: string
          payload_json?: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_event_id: string
          stripe_subscription_id?: string | null
          trace_id: string
        }
        Update: {
          amount?: number | null
          checkout_session_id?: string | null
          currency?: string | null
          email?: string | null
          error_message?: string | null
          event_type?: string
          id?: string
          payload_json?: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_event_id?: string
          stripe_subscription_id?: string | null
          trace_id?: string
        }
        Relationships: []
      }
      student_access: {
        Row: {
          access_ended_at: string | null
          access_granted_at: string
          id: string
          is_lifetime: boolean
          last_synced_at: string
          product_key: string
          status: string
          stripe_checkout_session_id: string | null
          stripe_customer_id: string | null
          stripe_price_id: string | null
          stripe_subscription_id: string | null
          tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_ended_at?: string | null
          access_granted_at?: string
          id?: string
          is_lifetime?: boolean
          last_synced_at?: string
          product_key?: string
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_ended_at?: string | null
          access_granted_at?: string
          id?: string
          is_lifetime?: boolean
          last_synced_at?: string
          product_key?: string
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_access_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          auth_user_id: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          phone: string | null
          stripe_customer_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          phone?: string | null
          stripe_customer_id?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          stripe_customer_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      toolkit_items: {
        Row: {
          category: string
          created_at: string
          created_by: string
          description: string
          external_url: string | null
          file_url: string | null
          icon: string
          id: string
          sort_order: number
          title: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by: string
          description?: string
          external_url?: string | null
          file_url?: string | null
          icon?: string
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string
          description?: string
          external_url?: string | null
          file_url?: string | null
          icon?: string
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      trade_entries: {
        Row: {
          actual_pnl: number | null
          contracts: number | null
          created_at: string
          emotional_state: number
          entry_price: number | null
          exit_price: number | null
          followed_rules: boolean
          id: string
          instrument_type: string | null
          is_oversized: boolean
          notes: string | null
          outcome: string | null
          plan_id: string | null
          planned_risk_dollars: number | null
          risk_reward: number
          risk_used: number
          screenshot_url: string | null
          symbol: string | null
          trade_date: string
          user_id: string
          vault_verified: boolean
          vault_verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          actual_pnl?: number | null
          contracts?: number | null
          created_at?: string
          emotional_state: number
          entry_price?: number | null
          exit_price?: number | null
          followed_rules: boolean
          id?: string
          instrument_type?: string | null
          is_oversized?: boolean
          notes?: string | null
          outcome?: string | null
          plan_id?: string | null
          planned_risk_dollars?: number | null
          risk_reward: number
          risk_used: number
          screenshot_url?: string | null
          symbol?: string | null
          trade_date?: string
          user_id: string
          vault_verified?: boolean
          vault_verified_at?: string | null
        }
        Update: {
          actual_pnl?: number | null
          contracts?: number | null
          created_at?: string
          emotional_state?: number
          entry_price?: number | null
          exit_price?: number | null
          followed_rules?: boolean
          id?: string
          instrument_type?: string | null
          is_oversized?: boolean
          notes?: string | null
          outcome?: string | null
          plan_id?: string | null
          planned_risk_dollars?: number | null
          risk_reward?: number
          risk_used?: number
          screenshot_url?: string | null
          symbol?: string | null
          trade_date?: string
          user_id?: string
          vault_verified?: boolean
          vault_verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trade_entries_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "approved_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      trade_intents: {
        Row: {
          actual_pnl: number | null
          block_reason: string | null
          closed_at: string | null
          contracts: number
          created_at: string
          direction: string
          estimated_risk: number
          id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_pnl?: number | null
          block_reason?: string | null
          closed_at?: string | null
          contracts: number
          created_at?: string
          direction: string
          estimated_risk: number
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          actual_pnl?: number | null
          block_reason?: string | null
          closed_at?: string | null
          contracts?: number
          created_at?: string
          direction?: string
          estimated_risk?: number
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      trader_dna: {
        Row: {
          created_at: string
          experience_level: string
          insights_version: number
          instruments: string[]
          last_analyzed_at: string | null
          personality_tags: string[]
          raw_profile: NonNullable<Json>
          strengths: NonNullable<Json>
          trading_style: string
          updated_at: string
          user_id: string
          weaknesses: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          experience_level?: string
          insights_version?: number
          instruments?: string[]
          last_analyzed_at?: string | null
          personality_tags?: string[]
          raw_profile?: NonNullable<Json>
          strengths?: NonNullable<Json>
          trading_style?: string
          updated_at?: string
          user_id: string
          weaknesses?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          experience_level?: string
          insights_version?: number
          instruments?: string[]
          last_analyzed_at?: string | null
          personality_tags?: string[]
          raw_profile?: NonNullable<Json>
          strengths?: NonNullable<Json>
          trading_style?: string
          updated_at?: string
          user_id?: string
          weaknesses?: NonNullable<Json>
        }
        Relationships: []
      }
      trading_rules: {
        Row: {
          allowed_sessions: string[]
          created_at: string
          forbidden_behaviors: string[]
          id: string
          max_daily_loss: number
          max_risk_per_trade: number
          max_trades_per_day: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed_sessions?: string[]
          created_at?: string
          forbidden_behaviors?: string[]
          id?: string
          max_daily_loss?: number
          max_risk_per_trade?: number
          max_trades_per_day?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          allowed_sessions?: string[]
          created_at?: string
          forbidden_behaviors?: string[]
          id?: string
          max_daily_loss?: number
          max_risk_per_trade?: number
          max_trades_per_day?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trading_sessions: {
        Row: {
          created_at: string
          cutoff_time: string
          hard_close_time: string
          id: string
          session_date: string
          start_time: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cutoff_time: string
          hard_close_time: string
          id?: string
          session_date: string
          start_time: string
          user_id: string
        }
        Update: {
          created_at?: string
          cutoff_time?: string
          hard_close_time?: string
          id?: string
          session_date?: string
          start_time?: string
          user_id?: string
        }
        Relationships: []
      }
      user_activity_logs: {
        Row: {
          created_at: string
          event_name: string
          id: string
          metadata_json: Json | null
          page_key: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          metadata_json?: Json | null
          page_key?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          metadata_json?: Json | null
          page_key?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_blocks: {
        Row: {
          blocked_user_id: string
          blocker_id: string
          created_at: string
          id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          blocked_user_id: string
          blocker_id: string
          created_at?: string
          id?: string
          reason?: string | null
        }
        Update: {
          blocked_user_id?: string
          blocker_id?: string
          created_at?: string
          id?: string
          reason?: string | null
        }
        Relationships: []
      }
      user_nudges_dismissed: {
        Row: {
          dismissed_until: string
          nudge_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          dismissed_until?: string
          nudge_key: string
          user_id: string
        }
        Update: {
          dismissed_until?: string
          nudge_key?: string
          user_id?: string
        }
        Relationships: []
      }
      user_playbook_state: {
        Row: {
          last_chapter_id: string | null
          last_page_viewed: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_chapter_id?: string | null
          last_page_viewed?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          last_chapter_id?: string | null
          last_page_viewed?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_playbook_state_last_chapter_id_fkey"
            columns: ["last_chapter_id"]
            isOneToOne: false
            referencedRelation: "playbook_chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          default_market: string
          notifications_enabled: boolean
          notify_announcements: boolean
          notify_chat: boolean
          notify_coach_reply: boolean
          notify_live_events: boolean
          notify_new_modules: boolean
          notify_pulse: boolean
          notify_pulse_qqq: boolean
          notify_pulse_spy: boolean
          preferred_alert_channel: string
          risk_percent_override: number | null
          session_autopause_minutes: number
          sounds_enabled: boolean
          trading_style: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          default_market?: string
          notifications_enabled?: boolean
          notify_announcements?: boolean
          notify_chat?: boolean
          notify_coach_reply?: boolean
          notify_live_events?: boolean
          notify_new_modules?: boolean
          notify_pulse?: boolean
          notify_pulse_qqq?: boolean
          notify_pulse_spy?: boolean
          preferred_alert_channel?: string
          risk_percent_override?: number | null
          session_autopause_minutes?: number
          sounds_enabled?: boolean
          trading_style?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          default_market?: string
          notifications_enabled?: boolean
          notify_announcements?: boolean
          notify_chat?: boolean
          notify_coach_reply?: boolean
          notify_live_events?: boolean
          notify_new_modules?: boolean
          notify_pulse?: boolean
          notify_pulse_qqq?: boolean
          notify_pulse_spy?: boolean
          preferred_alert_channel?: string
          risk_percent_override?: number | null
          session_autopause_minutes?: number
          sounds_enabled?: boolean
          trading_style?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          access_source: string
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          subscription_expires_at: string | null
          subscription_started_at: string | null
          subscription_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_source?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          subscription_expires_at?: string | null
          subscription_started_at?: string | null
          subscription_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_source?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          subscription_expires_at?: string | null
          subscription_started_at?: string | null
          subscription_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_task: {
        Row: {
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          status: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          status?: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          status?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      vault_classroom_links: {
        Row: {
          classroom: string
          join_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classroom: string
          join_url: string
          updated_at?: string
        }
        Update: {
          classroom?: string
          join_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      vault_daily_checklist: {
        Row: {
          completed: boolean
          created_at: string
          date: string
          emotional_control: number
          id: string
          mental_state: number
          plan_reviewed: boolean
          risk_confirmed: boolean
          sleep_quality: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          date?: string
          emotional_control: number
          id?: string
          mental_state: number
          plan_reviewed?: boolean
          risk_confirmed?: boolean
          sleep_quality: number
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          date?: string
          emotional_control?: number
          id?: string
          mental_state?: number
          plan_reviewed?: boolean
          risk_confirmed?: boolean
          sleep_quality?: number
          user_id?: string
        }
        Relationships: []
      }
      vault_events: {
        Row: {
          created_at: string
          event_context: Json | null
          event_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_context?: Json | null
          event_type: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_context?: Json | null
          event_type?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      vault_focus_sessions: {
        Row: {
          cooldown_after_loss_minutes: number
          created_at: string
          duration_minutes: number
          ends_at: string
          goals: string | null
          id: string
          max_trades: number
          started_at: string
          status: string
          trades_taken: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cooldown_after_loss_minutes?: number
          created_at?: string
          duration_minutes: number
          ends_at: string
          goals?: string | null
          id?: string
          max_trades?: number
          started_at?: string
          status?: string
          trades_taken?: number
          user_id: string
        }
        Update: {
          cooldown_after_loss_minutes?: number
          created_at?: string
          duration_minutes?: number
          ends_at?: string
          goals?: string | null
          id?: string
          max_trades?: number
          started_at?: string
          status?: string
          trades_taken?: number
          user_id?: string
        }
        Relationships: []
      }
      vault_fulfillment_incidents: {
        Row: {
          active: boolean
          first_seen_at: string
          incident_key: string
          kind: string
          last_notified_at: string | null
          last_seen_at: string
          notification_id: string | null
          reference_id: string
          resolved_at: string | null
          summary: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          first_seen_at?: string
          incident_key: string
          kind: string
          last_notified_at?: string | null
          last_seen_at?: string
          notification_id?: string | null
          reference_id: string
          resolved_at?: string | null
          summary: string
        }
        Update: {
          active?: boolean
          first_seen_at?: string
          incident_key?: string
          kind?: string
          last_notified_at?: string | null
          last_seen_at?: string
          notification_id?: string | null
          reference_id?: string
          resolved_at?: string | null
          summary?: string
        }
        Relationships: []
      }
      vault_fulfillment_monitor_config: {
        Row: {
          business_user_id: string | null
          enabled_at: string
          last_checked_at: string | null
          owner_user_id: string
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          business_user_id?: string | null
          enabled_at?: string
          last_checked_at?: string | null
          owner_user_id: string
          singleton?: boolean
        }
        Update: {
          business_user_id?: string | null
          enabled_at?: string
          last_checked_at?: string | null
          owner_user_id?: string
          singleton?: boolean
        }
        Relationships: []
      }
      vault_mentoring_entitlements: {
        Row: {
          amount_cents: number
          auth_user_id: string | null
          booked_event_uri: string | null
          booked_start_at: string | null
          calendly_event_type_uri: string
          calendly_link_created_at: string | null
          calendly_link_url: string | null
          claimed_at: string | null
          created_at: string
          currency: string
          dispatched_at: string | null
          email: string
          ghl_contact_id: string | null
          ghl_location_id: string
          ghl_order_id: string
          ghl_price_id: string
          ghl_product_id: string
          ghl_transaction_id: string
          id: string
          last_calendly_event_at: string | null
          link_attempt_started_at: string | null
          livemode: boolean
          reschedule_count: number
          staff_review_reason: string | null
          status: string
          stripe_charge_id: string
          stripe_customer_id: string
          stripe_payment_intent_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          auth_user_id?: string | null
          booked_event_uri?: string | null
          booked_start_at?: string | null
          calendly_event_type_uri: string
          calendly_link_created_at?: string | null
          calendly_link_url?: string | null
          claimed_at?: string | null
          created_at?: string
          currency: string
          dispatched_at?: string | null
          email: string
          ghl_contact_id?: string | null
          ghl_location_id: string
          ghl_order_id: string
          ghl_price_id: string
          ghl_product_id: string
          ghl_transaction_id: string
          id?: string
          last_calendly_event_at?: string | null
          link_attempt_started_at?: string | null
          livemode: boolean
          reschedule_count?: number
          staff_review_reason?: string | null
          status?: string
          stripe_charge_id: string
          stripe_customer_id: string
          stripe_payment_intent_id: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          auth_user_id?: string | null
          booked_event_uri?: string | null
          booked_start_at?: string | null
          calendly_event_type_uri?: string
          calendly_link_created_at?: string | null
          calendly_link_url?: string | null
          claimed_at?: string | null
          created_at?: string
          currency?: string
          dispatched_at?: string | null
          email?: string
          ghl_contact_id?: string | null
          ghl_location_id?: string
          ghl_order_id?: string
          ghl_price_id?: string
          ghl_product_id?: string
          ghl_transaction_id?: string
          id?: string
          last_calendly_event_at?: string | null
          link_attempt_started_at?: string | null
          livemode?: boolean
          reschedule_count?: number
          staff_review_reason?: string | null
          status?: string
          stripe_charge_id?: string
          stripe_customer_id?: string
          stripe_payment_intent_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      vault_mentoring_outbox: {
        Row: {
          attempts: number
          created_at: string
          dispatched_at: string | null
          entitlement_id: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          dispatched_at?: string | null
          entitlement_id: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          dispatched_at?: string | null
          entitlement_id?: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "vault_mentoring_outbox_entitlement_id_fkey"
            columns: ["entitlement_id"]
            isOneToOne: true
            referencedRelation: "vault_mentoring_entitlements"
            referencedColumns: ["id"]
          },
        ]
      }
      vault_mentoring_wake_tokens: {
        Row: {
          created_at: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          token: string
        }
        Update: {
          created_at?: string
          token?: string
        }
        Relationships: []
      }
      vault_onboarding_outbox: {
        Row: {
          attempts: number
          email: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
          stripe_subscription_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          email: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
          stripe_subscription_id: string
        }
        Update: {
          attempts?: number
          email?: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
          stripe_subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vault_onboarding_outbox_stripe_subscription_id_fkey"
            columns: ["stripe_subscription_id"]
            isOneToOne: true
            referencedRelation: "vault_return_memberships"
            referencedColumns: ["stripe_subscription_id"]
          },
        ]
      }
      vault_onboarding_wake_tokens: {
        Row: {
          created_at: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          token: string
        }
        Update: {
          created_at?: string
          token?: string
        }
        Relationships: []
      }
      vault_payment_recovery_outbox: {
        Row: {
          attempts: number
          auth_user_id: string | null
          created_at: string
          email: string
          kind: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
          stripe_invoice_id: string
          stripe_subscription_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          auth_user_id?: string | null
          created_at?: string
          email: string
          kind?: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
          stripe_invoice_id: string
          stripe_subscription_id: string
        }
        Update: {
          attempts?: number
          auth_user_id?: string | null
          created_at?: string
          email?: string
          kind?: string
          last_error?: string | null
          locked_until?: string | null
          next_attempt_at?: string
          sent_at?: string | null
          state?: string
          stripe_invoice_id?: string
          stripe_subscription_id?: string
        }
        Relationships: []
      }
      vault_return_claim_proofs: {
        Row: {
          email: string
          prepared_at: string
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email: string
          prepared_at?: string
          session_id: string
          user_id: string
        }
        Update: {
          email?: string
          prepared_at?: string
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      vault_return_memberships: {
        Row: {
          access_until: string
          auth_user_id: string | null
          checkout_session_id: string | null
          claim_session_id: string | null
          claimed_at: string | null
          email: string
          ghl_location_id: string | null
          ghl_order_id: string | null
          intro_amount_cents: number | null
          paid_at: string
          source: string
          status: string
          stripe_customer_id: string
          stripe_invoice_id: string | null
          stripe_payment_intent_id: string | null
          stripe_price_id: string | null
          stripe_subscription_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_until: string
          auth_user_id?: string | null
          checkout_session_id?: string | null
          claim_session_id?: string | null
          claimed_at?: string | null
          email: string
          ghl_location_id?: string | null
          ghl_order_id?: string | null
          intro_amount_cents?: number | null
          paid_at?: string
          source?: string
          status: string
          stripe_customer_id: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id: string
          updated_at?: string
        }
        Update: {
          access_until?: string
          auth_user_id?: string | null
          checkout_session_id?: string | null
          claim_session_id?: string | null
          claimed_at?: string | null
          email?: string
          ghl_location_id?: string | null
          ghl_order_id?: string | null
          intro_amount_cents?: number | null
          paid_at?: string
          source?: string
          status?: string
          stripe_customer_id?: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      vault_state: {
        Row: {
          account_balance: number
          created_at: string
          current_session_behavior: string
          daily_loss_limit: number
          date: string
          id: string
          last_activity_at: string | null
          last_block_reason: string | null
          loss_streak: number
          max_contracts_allowed: number
          max_trades_per_day: number
          open_trade: boolean
          risk_mode: string
          risk_remaining_today: number
          session_paused: boolean
          trades_remaining_today: number
          updated_at: string
          user_id: string
          vault_status: string
        }
        ComputedFields: never
        Insert: {
          account_balance?: number
          created_at?: string
          current_session_behavior?: string
          daily_loss_limit?: number
          date?: string
          id?: string
          last_activity_at?: string | null
          last_block_reason?: string | null
          loss_streak?: number
          max_contracts_allowed?: number
          max_trades_per_day?: number
          open_trade?: boolean
          risk_mode?: string
          risk_remaining_today?: number
          session_paused?: boolean
          trades_remaining_today?: number
          updated_at?: string
          user_id: string
          vault_status?: string
        }
        Update: {
          account_balance?: number
          created_at?: string
          current_session_behavior?: string
          daily_loss_limit?: number
          date?: string
          id?: string
          last_activity_at?: string | null
          last_block_reason?: string | null
          loss_streak?: number
          max_contracts_allowed?: number
          max_trades_per_day?: number
          open_trade?: boolean
          risk_mode?: string
          risk_remaining_today?: number
          session_paused?: boolean
          trades_remaining_today?: number
          updated_at?: string
          user_id?: string
          vault_status?: string
        }
        Relationships: []
      }
      weekly_report: {
        Row: {
          avg_risk_per_trade: number
          avg_trades_per_day: number
          block_rate: number
          created_at: string
          days_traded: number
          green_days: number
          id: string
          insight_text: string | null
          mode_fit: string | null
          most_common_block_reason: string | null
          period_end: string
          period_start: string
          red_days: number
          risk_saved: number
          risk_used: number
          stability_score: number
          trades_blocked: number
          trades_taken: number
          user_id: string
          yellow_days: number
        }
        ComputedFields: never
        Insert: {
          avg_risk_per_trade?: number
          avg_trades_per_day?: number
          block_rate?: number
          created_at?: string
          days_traded?: number
          green_days?: number
          id?: string
          insight_text?: string | null
          mode_fit?: string | null
          most_common_block_reason?: string | null
          period_end: string
          period_start: string
          red_days?: number
          risk_saved?: number
          risk_used?: number
          stability_score?: number
          trades_blocked?: number
          trades_taken?: number
          user_id: string
          yellow_days?: number
        }
        Update: {
          avg_risk_per_trade?: number
          avg_trades_per_day?: number
          block_rate?: number
          created_at?: string
          days_traded?: number
          green_days?: number
          id?: string
          insight_text?: string | null
          mode_fit?: string | null
          most_common_block_reason?: string | null
          period_end?: string
          period_start?: string
          red_days?: number
          risk_saved?: number
          risk_used?: number
          stability_score?: number
          trades_blocked?: number
          trades_taken?: number
          user_id?: string
          yellow_days?: number
        }
        Relationships: []
      }
    }
    Views: {
      live_sessions_public: {
        Row: {
          description: string | null
          duration_minutes: number | null
          id: string | null
          is_replay: boolean | null
          session_date: string | null
          session_type: string | null
          status: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          duration_minutes?: number | null
          id?: string | null
          is_replay?: boolean | null
          session_date?: string | null
          session_type?: string | null
          status?: string | null
          title?: string | null
        }
        Update: {
          description?: string | null
          duration_minutes?: number | null
          id?: string | null
          is_replay?: boolean | null
          session_date?: string | null
          session_type?: string | null
          status?: string | null
          title?: string | null
        }
        Relationships: []
      }
      pulse_market_status: {
        Row: {
          alert_expires_at: string | null
          at: number | null
          price: number | null
          received_at: string | null
          symbol: string | null
          timeframe: number | null
          zones: Json | null
        }
        ComputedFields: never
        Relationships: []
      }
      referral_stats: {
        Row: {
          current_streak_weeks: number | null
          last_referral_at: string | null
          total_paid: number | null
          total_signed_up: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_override_access: {
        Args: { new_status: string; reason: string; target_student_id: string }
        Returns: Json
      }
      begin_vault_mentoring_link: { Args: { p_id: string }; Returns: boolean }
      calculate_discipline_metrics: {
        Args: { _user_id: string }
        Returns: {
          can_trade: boolean
          discipline_score: number
          discipline_status: string
          streak_days: number
          trades_today: number
          violations_today: number
        }[]
      }
      calculate_position_size: {
        Args: {
          _account_size: number
          _risk_percent: number
          _stop_loss_percent: number
          _user_id: string
        }
        Returns: {
          adaptive_risk_limit: number
          allowed: boolean
          max_loss_amount: number
          position_size: number
          reason: string
          requested_risk: number
        }[]
      }
      calculate_vault_level: {
        Args: { _user_id: string }
        Returns: {
          level_rank: string
          level_title: string
          next_level_title: string
          progress_percent: number
          vault_level: number
          vault_xp: number
          xp_to_next_level: number
        }[]
      }
      calculate_vault_score: {
        Args: { _user_id: string }
        Returns: {
          adherence_component: number
          discipline_component: number
          emotion_component: number
          risk_component: number
          score: number
          tier: string
          trend: string
          violation_component: number
        }[]
      }
      can_manage_calendar_posts: {
        Args: { _user_id: string }
        Returns: boolean
      }
      can_read_pulse: { Args: { p_user: string }; Returns: boolean }
      can_use_free_community: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      change_member_friendship: {
        Args: { action: string; peer: string }
        Returns: undefined
      }
      check_trade_permission: {
        Args: { _user_id: string }
        Returns: {
          can_trade: boolean
          daily_loss_remaining: number
          discipline_score: number
          discipline_status: string
          max_risk_per_trade: number
          reason: string
          trades_remaining: number
        }[]
      }
      claim_vault_mentoring_jobs: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts: number
          created_at: string
          dispatched_at: string | null
          entitlement_id: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_mentoring_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_vault_onboarding_jobs: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts: number
          email: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
          stripe_subscription_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_onboarding_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_vault_payment_recovery_jobs: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts: number
          auth_user_id: string | null
          created_at: string
          email: string
          kind: string
          last_error: string | null
          locked_until: string | null
          next_attempt_at: string
          sent_at: string | null
          state: string
          stripe_invoice_id: string
          stripe_subscription_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_payment_recovery_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_vault_push_jobs: {
        Args: { batch_size?: number }
        Returns: {
          attempts: number
          available_at: string
          claim_token: string | null
          created_at: string
          device_id: string
          finished_at: string | null
          id: string
          last_error: string | null
          lease_until: string | null
          notification_id: string
          state: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "notification_push_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_vault_return_membership: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      cleanup_deleted_messages: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      close_trade_intent: {
        Args: { _trade_result: number; _user_id: string }
        Returns: {
          message: string
          new_vault_status: string
          success: boolean
        }[]
      }
      community_sidebar_summary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      complete_daily_checklist: {
        Args: {
          _emotional_control: number
          _mental_state: number
          _plan_reviewed: boolean
          _risk_confirmed: boolean
          _sleep_quality: number
          _user_id: string
        }
        Returns: {
          checklist_id: string
          message: string
          success: boolean
        }[]
      }
      complete_onboarding: {
        Args: {
          _balance: number
          _default_style: string
          _market_type: string
          _user_id: string
        }
        Returns: boolean
      }
      consume_vault_mentoring_wake: {
        Args: { p_token: string }
        Returns: boolean
      }
      consume_vault_onboarding_wake: {
        Args: { p_token: string }
        Returns: boolean
      }
      create_mention_notifications: {
        Args: {
          _body: string
          _mentioned_user_ids?: string[]
          _notify_everyone?: boolean
          _room_slug: string
          _sender_name: string
        }
        Returns: undefined
      }
      daily_vault_reset: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      decrement_risk_budget: {
        Args: { p_amount: number; p_user_id: string }
        Returns: undefined
      }
      detect_session_behavior: { Args: { _user_id: string }; Returns: string }
      discover_message_members: {
        Args: { term?: string }
        Returns: {
          activity_count: number
          avatar_url: string
          display_name: string
          is_rz: boolean
          user_id: string
          username: string
        }[]
      }
      finish_vault_push_job:
        | {
            Args: { job_id: string; lease_token: string; outcome: string }
            Returns: boolean
          }
        | {
            Args: {
              failure_code: string
              job_id: string
              lease_token: string
              outcome: string
            }
            Returns: boolean
          }
      generate_reports_for_user: {
        Args: { _period: string; _user_id: string }
        Returns: undefined
      }
      get_academy_role_name: { Args: { _user_id: string }; Returns: string }
      get_adaptive_risk_limit: {
        Args: { _user_id: string }
        Returns: {
          adaptive_risk_limit: number
          adjustment_factor: number
          consistency_modifier: number
          final_risk_limit: number
          protection_modifier: number
          risk_level: string
        }[]
      }
      get_community_profiles: {
        Args: { _user_ids: string[] }
        Returns: {
          academy_experience: string
          avatar_url: string
          banner_url: string
          bio: string
          created_at: string
          display_name: string
          role_level: string
          social_instagram: string
          social_tiktok: string
          social_twitter: string
          social_youtube: string
          user_id: string
          username: string
        }[]
      }
      get_daily_vault_status: {
        Args: { _user_id: string }
        Returns: {
          checklist_id: string
          daily_checklist_completed: boolean
          discipline_score: number
          max_trades_allowed: number
          required_actions_remaining: number
          trades_taken_today: number
          vault_level: number
          vault_open: boolean
          vault_score: number
        }[]
      }
      get_eod_review: {
        Args: { _user_id: string }
        Returns: {
          final_vault_status: string
          risk_saved: number
          risk_used: number
          total_result: number
          trades_blocked: number
          trades_taken: number
        }[]
      }
      get_mention_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          display_name: string
          user_id: string
          username: string
        }[]
      }
      get_micro_feedback: { Args: { _user_id: string }; Returns: string }
      get_my_access_state: {
        Args: Record<PropertyKey, never>
        Returns: {
          has_access: boolean
          product_key: string
          status: string
          stripe_customer_id: string
          student_id: string
          tier: string
          updated_at: string
        }[]
      }
      get_my_payment_lock: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      get_my_vault_mentoring: {
        Args: Record<PropertyKey, never>
        Returns: {
          booked_start_at: string
          booking_url: string
          id: string
          purchased_at: string
          reschedule_count: number
          status: string
        }[]
      }
      get_or_create_vault_state: {
        Args: { _user_id: string }
        Returns: {
          account_balance: number
          created_at: string
          current_session_behavior: string
          daily_loss_limit: number
          date: string
          id: string
          last_activity_at: string | null
          last_block_reason: string | null
          loss_streak: number
          max_contracts_allowed: number
          max_trades_per_day: number
          open_trade: boolean
          risk_mode: string
          risk_remaining_today: number
          session_paused: boolean
          trades_remaining_today: number
          updated_at: string
          user_id: string
          vault_status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_state"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_recent_activity: {
        Args: Record<PropertyKey, never>
        Returns: {
          activity_id: string
          activity_type: string
          created_at: string
          user_id: string
        }[]
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_vault_consistency_status: {
        Args: { _user_id: string }
        Returns: {
          consistency_level: string
          consistency_score: number
          discipline_velocity: number
          emotional_stability: number
          intervention_required: boolean
          recommended_risk_modifier: number
          risk_velocity: number
          trend_direction: string
          violation_trend: number
        }[]
      }
      get_vault_execution_permission: {
        Args: { _user_id: string }
        Returns: {
          block_reason: string
          consistency_level: string
          cooldown_active: boolean
          cooldown_remaining_minutes: number
          discipline_status: string
          effective_risk_limit: number
          execution_allowed: boolean
          intervention_required: boolean
          protection_level: string
          vault_open: boolean
        }[]
      }
      get_vault_feedback: {
        Args: { _user_id: string }
        Returns: {
          feedback_message: string
          feedback_type: string
          priority: number
          recommended_action: string
        }[]
      }
      get_vault_focus_status: { Args: { _user_id: string }; Returns: Json }
      get_vault_identity: {
        Args: { _user_id: string }
        Returns: {
          next_rank: string
          progress_percent: number
          rank_color: string
          vault_level: number
          vault_rank: string
          vault_score: number
          vault_title: string
        }[]
      }
      get_vault_mistake_analysis: {
        Args: { _user_id: string }
        Returns: {
          description: string
          impact_score: number
          mistake_type: string
          recommended_fix: string
          severity: string
        }[]
      }
      get_vault_protection_status: {
        Args: { _user_id: string }
        Returns: {
          discipline_deterioration_risk: boolean
          emotional_risk: boolean
          overtrading_risk: boolean
          protection_active: boolean
          protection_level: string
          protection_reason: string
          revenge_trading_risk: boolean
          risk_restriction_factor: number
          trade_cooldown_minutes: number
        }[]
      }
      get_vault_recovery_plan: {
        Args: { _user_id: string }
        Returns: {
          estimated_unlock_time: string
          is_locked: boolean
          lock_reason: string
          next_required_action: string
          recovery_progress_percent: number
          recovery_tasks_completed: number
          recovery_tasks_required: number
          tasks: Json
        }[]
      }
      get_vault_session_integrity: {
        Args: { _user_id: string }
        Returns: {
          integrity_percent: number
          trades_today: number
          verified_trades_today: number
        }[]
      }
      get_vault_state: {
        Args: { _user_id: string }
        Returns: {
          can_trade: boolean
          discipline_rank: string
          discipline_score: number
          risk_level: string
          state_reason: string
          vault_state: string
        }[]
      }
      get_vault_status: {
        Args: { _user_id: string }
        Returns: {
          can_trade: boolean
          daily_loss_remaining: number
          daily_loss_used: number
          discipline_rank: string
          discipline_score: number
          discipline_status: string
          max_daily_loss: number
          max_risk_per_trade: number
          max_trades_per_day: number
          reason: string
          streak_days: number
          trades_remaining: number
          trades_today: number
        }[]
      }
      get_vault_timeline: {
        Args: { _limit?: number; _user_id: string }
        Returns: {
          created_at: string
          event_context: Json
          event_id: string
          event_type: string
        }[]
      }
      grant_whitelist_access: { Args: { _email: string }; Returns: undefined }
      has_academy_permission: {
        Args: { _permission_key: string; _user_id: string }
        Returns: boolean
      }
      has_current_full_access: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_academy_ceo: { Args: { _user_id: string }; Returns: boolean }
      list_account_uploads_for_deletion: {
        Args: { target_user: string }
        Returns: {
          bucket_id: string
          name: string
        }[]
      }
      list_member_friends: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepted: boolean
          avatar_url: string
          display_name: string
          incoming: boolean
          user_id: string
        }[]
      }
      log_vault_event: {
        Args: { _event_context?: Json; _event_type: string; _user_id: string }
        Returns: string
      }
      mark_vault_mentoring_refunded: {
        Args: { p_payment_intent: string; p_reason: string }
        Returns: boolean
      }
      member_file_access: {
        Args: { object_name: string; writing: boolean }
        Returns: boolean
      }
      member_messaging_eligible: { Args: { uid: string }; Returns: boolean }
      my_space_get: { Args: Record<PropertyKey, never>; Returns: Json }
      my_space_save: { Args: { settings: Json }; Returns: undefined }
      nightly_memory_aggregation: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      notify_live_now: { Args: Record<PropertyKey, never>; Returns: undefined }
      open_member_conversation: { Args: { peer: string }; Returns: string }
      promote_to_ceo: { Args: { target_user_id: string }; Returns: undefined }
      pulse_authorize_delivery: { Args: { p_hash: string }; Returns: boolean }
      pulse_capture_health: { Args: { p_symbol: string }; Returns: Json }
      pulse_commit_snapshot: {
        Args: { p_posts: Json; p_revision: number; p_snapshot: Json }
        Returns: Json
      }
      pulse_feed: { Args: { p_after?: number }; Returns: Json }
      pulse_feed_current: { Args: Record<PropertyKey, never>; Returns: Json }
      pulse_feed_spy: { Args: Record<PropertyKey, never>; Returns: Json }
      pulse_feed_symbol: { Args: { p_symbol: string }; Returns: Json }
      pulse_image_archive_get: {
        Args: { p_image_id: string; p_token: string }
        Returns: Json
      }
      pulse_image_archive_pending: { Args: { p_token: string }; Returns: Json }
      pulse_image_archive_put: {
        Args: {
          p_image_id: string
          p_png: string
          p_sha256: string
          p_token: string
        }
        Returns: boolean
      }
      pulse_image_archive_retry: {
        Args: { p_failure: string; p_image_id: string; p_token: string }
        Returns: boolean
      }
      pulse_liquidity_claim: {
        Args: { p_force?: boolean; p_timeframe?: number; p_token: string }
        Returns: Json
      }
      pulse_liquidity_feed: { Args: Record<PropertyKey, never>; Returns: Json }
      pulse_liquidity_finish: {
        Args: {
          p_lease: string
          p_result: Json
          p_timeframe: number
          p_token: string
        }
        Returns: boolean
      }
      pulse_market_liquidity_claim: {
        Args: {
          p_force?: boolean
          p_symbol?: string
          p_timeframe?: number
          p_token: string
        }
        Returns: Json
      }
      pulse_market_liquidity_feed: {
        Args: { p_symbol?: string }
        Returns: Json
      }
      pulse_market_liquidity_finish: {
        Args: {
          p_lease: string
          p_result: Json
          p_symbol: string
          p_timeframe: number
          p_token: string
        }
        Returns: boolean
      }
      pulse_processing_state: { Args: { p_timeframe: number }; Returns: Json }
      pulse_qqq_commit_snapshot: {
        Args: {
          p_posts: Json
          p_revision: number
          p_snapshot: Json
          p_token: string
        }
        Returns: Json
      }
      pulse_qqq_processing_state: {
        Args: { p_timeframe: number; p_token: string }
        Returns: Json
      }
      pulse_qqq_watchdog: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      pulse_spy_capture_claim: { Args: { p_token: string }; Returns: Json }
      pulse_spy_capture_finish: {
        Args: {
          p_event_id: string
          p_lease: string
          p_result: Json
          p_token: string
        }
        Returns: boolean
      }
      pulse_spy_capture_probe_claim: {
        Args: { p_token: string }
        Returns: Json
      }
      pulse_spy_capture_watchdog: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      pulse_spy_commit_snapshot: {
        Args: {
          p_posts: Json
          p_revision: number
          p_snapshot: Json
          p_token: string
        }
        Returns: Json
      }
      pulse_spy_processing_state: {
        Args: { p_timeframe: number; p_token: string }
        Returns: Json
      }
      pulse_spy_reaction_set: {
        Args: { p_active: boolean; p_emoji: string; p_event_id: string }
        Returns: undefined
      }
      pulse_spy_reactions_read: {
        Args: { p_event_ids: string[] }
        Returns: {
          active: boolean
          count: number
          emoji: string
          event_id: string
        }[]
      }
      pulse_spy_watchdog: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      pulse_spy_worker_allowed: { Args: { p_token: string }; Returns: boolean }
      pulse_symbol_opted_in: {
        Args: { qqq: boolean; spy: boolean; symbol: string }
        Returns: boolean
      }
      pulse_watchdog: { Args: Record<PropertyKey, never>; Returns: undefined }
      read_member_conversation: {
        Args: { conversation: string; through_time: string }
        Returns: undefined
      }
      record_vault_ghl_direct_invoice_payment: {
        Args: {
          p_customer: string
          p_email: string
          p_end: string
          p_invoice: string
          p_location: string
          p_order: string
          p_payment_intent: string
          p_price: string
          p_status: string
          p_subscription: string
        }
        Returns: boolean
      }
      record_vault_ghl_invoice_payment: {
        Args: {
          p_customer: string
          p_email: string
          p_end: string
          p_invoice: string
          p_location: string
          p_order: string
          p_payment_intent: string
          p_price: string
          p_status: string
          p_subscription: string
        }
        Returns: boolean
      }
      record_vault_mentoring_payment: {
        Args: {
          p_amount: number
          p_charge: string
          p_contact: string
          p_currency: string
          p_customer: string
          p_email: string
          p_event_type: string
          p_livemode: boolean
          p_location: string
          p_order: string
          p_payment_intent: string
          p_price: string
          p_product: string
          p_transaction: string
        }
        Returns: boolean
      }
      record_vault_return_payment: {
        Args: {
          p_checkout: string
          p_customer: string
          p_email: string
          p_end: string
          p_status: string
          p_subscription: string
        }
        Returns: undefined
      }
      register_device_token: {
        Args: { _platform?: string; _token: string }
        Returns: undefined
      }
      repair_whitelist_access: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      revoke_whitelist_access: { Args: { _email: string }; Returns: undefined }
      search_member_messages: {
        Args: { conversation: string; term: string }
        Returns: {
          attachments: NonNullable<Json>
          body: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "member_messages"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      search_message_members: {
        Args: { term: string }
        Returns: {
          avatar_url: string
          display_name: string
          user_id: string
        }[]
      }
      send_member_message: {
        Args: {
          conversation: string
          message_attachments?: Json
          message_body: string
          message_id: string
        }
        Returns: {
          attachments: NonNullable<Json>
          body: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        SetofOptions: {
          from: "*"
          to: "member_messages"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      send_member_space_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      set_account_balance: {
        Args: { _balance: number; _user_id: string }
        Returns: {
          account_balance: number
          created_at: string
          current_session_behavior: string
          daily_loss_limit: number
          date: string
          id: string
          last_activity_at: string | null
          last_block_reason: string | null
          loss_streak: number
          max_contracts_allowed: number
          max_trades_per_day: number
          open_trade: boolean
          risk_mode: string
          risk_remaining_today: number
          session_paused: boolean
          trades_remaining_today: number
          updated_at: string
          user_id: string
          vault_status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_state"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      set_member_message_block: {
        Args: { blocked: boolean; peer: string }
        Returns: undefined
      }
      start_live_now: { Args: Record<PropertyKey, never>; Returns: string }
      start_vault_focus_session: {
        Args: {
          cooldown_after_loss_minutes?: number
          duration_minutes: number
          goals?: string
          max_trades?: number
        }
        Returns: string
      }
      stop_live_now: { Args: Record<PropertyKey, never>; Returns: undefined }
      submit_trade_intent: {
        Args: {
          _contracts: number
          _direction: string
          _estimated_risk: number
          _user_id: string
        }
        Returns: {
          intent_id: string
          message: string
          success: boolean
        }[]
      }
      unregister_device_token: {
        Args: { _platform?: string }
        Returns: undefined
      }
      update_vault_risk_mode: {
        Args: { _risk_mode: string; _user_id: string }
        Returns: {
          account_balance: number
          created_at: string
          current_session_behavior: string
          daily_loss_limit: number
          date: string
          id: string
          last_activity_at: string | null
          last_block_reason: string | null
          loss_streak: number
          max_contracts_allowed: number
          max_trades_per_day: number
          open_trade: boolean
          risk_mode: string
          risk_remaining_today: number
          session_paused: boolean
          trades_remaining_today: number
          updated_at: string
          user_id: string
          vault_status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "vault_state"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      vault_access_for_user: { Args: { uid: string }; Returns: boolean }
      vault_billing_past_due: { Args: { uid: string }; Returns: boolean }
      vault_can_broadcast: { Args: { uid: string }; Returns: boolean }
      vault_can_read_chat_file: {
        Args: { object_name: string }
        Returns: boolean
      }
      vault_fulfillment_issues: {
        Args: Record<PropertyKey, never>
        Returns: {
          incident_key: string
          kind: string
          reference_id: string
          summary: string
        }[]
      }
      vault_fulfillment_watchdog: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      vault_mentoring_booked_starts: {
        Args: { p_from: string; p_to: string }
        Returns: string[]
      }
      vault_mentoring_outstanding_count: {
        Args: { p_exclude: string }
        Returns: number
      }
      vault_mentoring_wake: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      vault_notification_deliverable: {
        Args: { nid: string; uid: string }
        Returns: boolean
      }
      vault_notify_fulfillment_owner: {
        Args: { p_body: string; p_title: string }
        Returns: string
      }
      vault_onboarding_wake: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      vault_paid_notification: {
        Args: { kind: string; path: string; title: string }
        Returns: boolean
      }
      vault_payment_locked: { Args: { uid: string }; Returns: boolean }
      vault_payment_recovery_wake: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      vault_return_caller_session_ok: {
        Args: { p_claim_session: string; p_claimed_at: string; p_uid: string }
        Returns: boolean
      }
      wake_vault_push: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: {
      app_role:
        | "free"
        | "vault_os_owner"
        | "vault_access"
        | "vault_intelligence"
        | "operator"
        | "basic_tier"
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
    Enums: {
      app_role: [
        "free",
        "vault_os_owner",
        "vault_access",
        "vault_intelligence",
        "operator",
        "basic_tier",
      ],
    },
  },
} as const
