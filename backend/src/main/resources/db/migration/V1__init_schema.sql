-- ============================================================
-- Stitchify Database Schema
-- V1 — Initial Schema
-- ============================================================

-- ── Extensions ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- for full-text search on product names

-- ── Users ───────────────────────────────────────────────────
CREATE TABLE users (
    id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email          VARCHAR(255) NOT NULL UNIQUE,
    password_hash  VARCHAR(255) NOT NULL,
    name           VARCHAR(255) NOT NULL,
    phone          VARCHAR(50),
    avatar_url     TEXT,
    role           VARCHAR(20)  NOT NULL DEFAULT 'USER'
                   CHECK (role IN ('USER', 'ADMIN', 'SUPER_ADMIN')),
    is_active      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_users_email ON users(email);

-- ── Refresh Tokens ──────────────────────────────────────────
CREATE TABLE refresh_tokens (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  VARCHAR(512) NOT NULL UNIQUE,
    expiry_date TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked     BOOLEAN NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_hash ON refresh_tokens(token_hash);

-- ── Addresses ───────────────────────────────────────────────
CREATE TABLE addresses (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label        VARCHAR(100) NOT NULL DEFAULT 'Home',
    name         VARCHAR(255) NOT NULL,
    phone        VARCHAR(50)  NOT NULL,
    street       TEXT         NOT NULL,
    city         VARCHAR(100) NOT NULL,
    postal_code  VARCHAR(20)  NOT NULL,
    country      VARCHAR(100) NOT NULL DEFAULT 'Pakistan',
    is_default   BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at   TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_addresses_user ON addresses(user_id);

-- ── Categories ──────────────────────────────────────────────
CREATE TABLE categories (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    sort_order  INT NOT NULL DEFAULT 0
);

-- ── Products ─────────────────────────────────────────────────
CREATE TABLE products (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug            VARCHAR(255) NOT NULL UNIQUE,
    name            VARCHAR(255) NOT NULL,
    tagline         VARCHAR(500),
    description     TEXT,
    category_id     INT NOT NULL REFERENCES categories(id),
    price           NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
    compare_at_price NUMERIC(12, 2) CHECK (compare_at_price >= 0),
    currency        VARCHAR(10)  NOT NULL DEFAULT 'PKR',
    material        VARCHAR(255),
    brand           VARCHAR(255),
    model_path      VARCHAR(500),  -- GLB path in /public/models/
    rating          NUMERIC(3, 2) NOT NULL DEFAULT 0.0 CHECK (rating BETWEEN 0 AND 5),
    review_count    INT NOT NULL DEFAULT 0,
    stock           INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    status          VARCHAR(20) NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'draft', 'archived')),
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    is_new          BOOLEAN NOT NULL DEFAULT TRUE,
    is_bestseller   BOOLEAN NOT NULL DEFAULT FALSE,
    tags            TEXT[],  -- PostgreSQL array for tags
    created_at      TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_featured ON products(is_featured);
CREATE INDEX idx_products_name_trgm ON products USING gin(name gin_trgm_ops);

-- ── Product Images ────────────────────────────────────────────
CREATE TABLE product_images (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id    UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    image_url     TEXT NOT NULL,
    alt_text      VARCHAR(255),
    display_order INT  NOT NULL DEFAULT 0
);
CREATE INDEX idx_product_images_product ON product_images(product_id, display_order);

-- ── Product Colors ────────────────────────────────────────────
CREATE TABLE product_colors (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    name       VARCHAR(100) NOT NULL,
    hex        VARCHAR(10)  NOT NULL,
    stock      INT          NOT NULL DEFAULT 0
);
CREATE INDEX idx_product_colors_product ON product_colors(product_id);

-- ── Product Sizes ──────────────────────────────────────────────
CREATE TABLE product_sizes (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID        NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size_value VARCHAR(20) NOT NULL
               CHECK (size_value IN ('XS','S','M','L','XL','2XL','3XL','XXL','XXXL','One Size')),
    sort_order INT         NOT NULL DEFAULT 0
);
CREATE INDEX idx_product_sizes_product ON product_sizes(product_id);

-- ── Design Areas (catalog of all possible design areas) ────────
CREATE TABLE design_areas (
    id       VARCHAR(50) PRIMARY KEY,  -- e.g. 'front', 'back', 'left-sleeve'
    label    VARCHAR(100) NOT NULL,
    width    NUMERIC(10, 2),
    height   NUMERIC(10, 2),
    pos_x    NUMERIC(10, 2),
    pos_y    NUMERIC(10, 2),
    uv_region JSONB        -- { x, y, width, height } for 3D UV mapping
);

-- ── Product Design Areas (many-to-many) ────────────────────────
CREATE TABLE product_design_areas (
    product_id     UUID        NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    design_area_id VARCHAR(50) NOT NULL REFERENCES design_areas(id) ON DELETE CASCADE,
    sort_order     INT         NOT NULL DEFAULT 0,
    PRIMARY KEY (product_id, design_area_id)
);

-- ── Reviews ────────────────────────────────────────────────────
CREATE TABLE reviews (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID    NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id    UUID    NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
    rating     SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment    TEXT,
    verified   BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    UNIQUE (product_id, user_id)  -- one review per product per user
);
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_user    ON reviews(user_id);

-- ── Stickers ───────────────────────────────────────────────────
CREATE TABLE stickers (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(255) NOT NULL,
    category    VARCHAR(50)  NOT NULL
                CHECK (category IN ('anime','gaming','cars','sports','minimal',
                                    'streetwear','cyberpunk','luxury','abstract','vintage','ai-generated')),
    image_url   TEXT NOT NULL,
    preview_url TEXT,
    tags        TEXT[],
    is_premium  BOOLEAN NOT NULL DEFAULT FALSE,
    usage_count INT     NOT NULL DEFAULT 0,
    status      VARCHAR(20) NOT NULL DEFAULT 'active'
                CHECK (status IN ('active', 'inactive')),
    created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_stickers_category ON stickers(category);
CREATE INDEX idx_stickers_status   ON stickers(status);
CREATE INDEX idx_stickers_name_trgm ON stickers USING gin(name gin_trgm_ops);

-- ── AI Generations ─────────────────────────────────────────────
CREATE TABLE ai_generations (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id             UUID        REFERENCES users(id) ON DELETE SET NULL,
    prompt              TEXT        NOT NULL,
    style               VARCHAR(100),
    product_type        VARCHAR(100),
    generated_image_url TEXT,
    generation_time_ms  BIGINT,
    provider            VARCHAR(50) NOT NULL DEFAULT 'mock',
    cost                NUMERIC(10, 4) DEFAULT 0,
    status              VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'completed', 'failed')),
    created_at          TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_ai_generations_user ON ai_generations(user_id);

-- ── User Prompt Usages ─────────────────────────────────────────
CREATE TABLE user_prompt_usages (
    user_id        UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    prompts_used   INT NOT NULL DEFAULT 0,
    prompts_limit  INT NOT NULL DEFAULT 3,
    last_prompt_at TIMESTAMP WITH TIME ZONE
);

-- ── Uploaded Designs ───────────────────────────────────────────
CREATE TABLE uploaded_designs (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      UUID    REFERENCES users(id) ON DELETE SET NULL,
    file_name    VARCHAR(255) NOT NULL,
    file_path    TEXT         NOT NULL,
    content_type VARCHAR(100) NOT NULL,
    file_size    BIGINT       NOT NULL,
    created_at   TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_uploaded_designs_user ON uploaded_designs(user_id);

-- ── Saved Designs ──────────────────────────────────────────────
-- Stores full customizer state for a user's saved design
CREATE TABLE saved_designs (
    id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id        UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name           VARCHAR(255) NOT NULL,
    product_id     UUID    NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    selected_color VARCHAR(20),
    thumbnail_url  TEXT,
    layers_json    JSONB   NOT NULL DEFAULT '[]',  -- full AnyLayer[] array from frontend
    created_at     TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_saved_designs_user ON saved_designs(user_id);

-- ── Wishlists ──────────────────────────────────────────────────
CREATE TABLE wishlists (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    added_at   TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, product_id)
);
CREATE INDEX idx_wishlists_user ON wishlists(user_id);

-- ── Coupons ────────────────────────────────────────────────────
CREATE TABLE coupons (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code              VARCHAR(50)    NOT NULL UNIQUE,
    discount_percentage NUMERIC(5, 2) NOT NULL CHECK (discount_percentage BETWEEN 0 AND 100),
    max_discount      NUMERIC(12, 2),
    min_order_value   NUMERIC(12, 2) NOT NULL DEFAULT 0,
    usage_limit       INT,
    usage_count       INT NOT NULL DEFAULT 0,
    is_active         BOOLEAN NOT NULL DEFAULT TRUE,
    expires_at        TIMESTAMP WITH TIME ZONE,
    created_at        TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_coupons_code ON coupons(code);

-- ── Cart Items ─────────────────────────────────────────────────
-- Server-side cart (guest uses session_id, user uses user_id)
CREATE TABLE cart_items (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id           UUID    REFERENCES users(id) ON DELETE CASCADE,
    session_id        VARCHAR(255),  -- for guest checkout
    product_id        UUID    NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size              VARCHAR(20) NOT NULL,
    color_name        VARCHAR(100) NOT NULL,
    color_hex         VARCHAR(10)  NOT NULL,
    quantity          INT          NOT NULL DEFAULT 1 CHECK (quantity > 0),
    unit_price        NUMERIC(12, 2) NOT NULL,
    customization_json JSONB,  -- { layers, previewImage, hasCustomization }
    added_at          TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CHECK (user_id IS NOT NULL OR session_id IS NOT NULL)
);
CREATE INDEX idx_cart_items_user    ON cart_items(user_id);
CREATE INDEX idx_cart_items_session ON cart_items(session_id);

-- ── Orders ─────────────────────────────────────────────────────
CREATE TABLE orders (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number        VARCHAR(50) NOT NULL UNIQUE,  -- e.g. STF-20260724-X9A3
    user_id             UUID REFERENCES users(id) ON DELETE SET NULL,
    status              VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending','confirmed','processing',
                                          'shipped','delivered','cancelled')),
    subtotal            NUMERIC(12, 2) NOT NULL,
    shipping_cost       NUMERIC(12, 2) NOT NULL DEFAULT 0,
    discount            NUMERIC(12, 2) NOT NULL DEFAULT 0,
    total               NUMERIC(12, 2) NOT NULL,
    coupon_code         VARCHAR(50),
    payment_method      VARCHAR(20)  NOT NULL DEFAULT 'cod',
    -- Shipping Address (embedded, denormalized for order history integrity)
    shipping_name       VARCHAR(255) NOT NULL,
    shipping_phone      VARCHAR(50)  NOT NULL,
    shipping_street     TEXT         NOT NULL,
    shipping_city       VARCHAR(100) NOT NULL,
    shipping_postal_code VARCHAR(20) NOT NULL,
    shipping_country    VARCHAR(100) NOT NULL,
    notes               TEXT,
    admin_remarks       TEXT,
    estimated_delivery  TIMESTAMP WITH TIME ZONE,
    created_at          TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_orders_user        ON orders(user_id);
CREATE INDEX idx_orders_status      ON orders(status);
CREATE INDEX idx_orders_number      ON orders(order_number);
CREATE INDEX idx_orders_created_at  ON orders(created_at DESC);

-- ── Order Items ────────────────────────────────────────────────
CREATE TABLE order_items (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id            UUID          NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id          UUID          REFERENCES products(id) ON DELETE SET NULL,
    product_name        VARCHAR(255)  NOT NULL,
    product_slug        VARCHAR(255)  NOT NULL,
    size                VARCHAR(20)   NOT NULL,
    color_name          VARCHAR(100)  NOT NULL,
    color_hex           VARCHAR(10)   NOT NULL,
    quantity            INT           NOT NULL CHECK (quantity > 0),
    unit_price          NUMERIC(12, 2) NOT NULL,
    customization_json  JSONB,  -- full { layers, previewImage } snapshot
    created_at          TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- ── Audit Logs ─────────────────────────────────────────────────
CREATE TABLE audit_logs (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
    action      VARCHAR(100) NOT NULL,  -- e.g. 'PRODUCT_CREATED', 'ORDER_STATUS_CHANGED'
    entity_name VARCHAR(100),
    entity_id   VARCHAR(255),
    details     JSONB,
    ip_address  VARCHAR(50),
    created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_audit_logs_user   ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_name, entity_id);

-- ── Updated_at Trigger Function ────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at    BEFORE UPDATE ON users    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_orders_updated_at   BEFORE UPDATE ON orders   FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
