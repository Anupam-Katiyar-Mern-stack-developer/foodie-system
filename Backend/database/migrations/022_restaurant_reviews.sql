CREATE TABLE IF NOT EXISTS restaurant_reviews (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT NOT NULL,
    order_id BIGINT NOT NULL UNIQUE,

    rating SMALLINT NOT NULL,
    review TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_review_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_review_order
        FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE CASCADE,

    CONSTRAINT check_review_rating
        CHECK (rating BETWEEN 1 AND 5)
);

CREATE INDEX IF NOT EXISTS idx_reviews_user_id
ON restaurant_reviews(user_id);