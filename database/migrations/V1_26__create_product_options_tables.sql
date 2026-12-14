CREATE TABLE product_options (
     id          BIGSERIAL PRIMARY KEY,
     product_id  BIGINT NOT NULL REFERENCES product(product_id) ON DELETE CASCADE,
     name        TEXT NOT NULL,
     position    INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX uq_product_options_product_name
    ON product_options(product_id, LOWER(BTRIM(name)));

CREATE INDEX idx_product_options_product_id
    ON product_options(product_id);

CREATE INDEX idx_product_options_position
    ON product_options(product_id, position);


CREATE TABLE product_option_values (
    id          BIGSERIAL PRIMARY KEY,
    option_id   BIGINT NOT NULL REFERENCES product_options(id) ON DELETE CASCADE,
    value       TEXT NOT NULL,
    position    INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX uq_product_option_values_option_value
    ON product_option_values(option_id, LOWER(BTRIM(value)));

CREATE UNIQUE INDEX uq_product_option_values_id_option
    ON product_option_values(id, option_id);

CREATE INDEX idx_product_option_values_option_id
    ON product_option_values(option_id);

CREATE INDEX idx_product_option_values_position
    ON product_option_values(option_id, position);


CREATE TABLE product_variant_option_values (
    variant_id      BIGINT NOT NULL REFERENCES product_variants(id) ON DELETE CASCADE,
    option_id       BIGINT NOT NULL REFERENCES product_options(id) ON DELETE CASCADE,
    option_value_id BIGINT NOT NULL,

    PRIMARY KEY (variant_id, option_id),

    CONSTRAINT fk_product_variant_option_values_option_value
       FOREIGN KEY (option_value_id, option_id)
           REFERENCES product_option_values(id, option_id)
           ON DELETE CASCADE
);

CREATE UNIQUE INDEX uq_product_variant_option_values_variant_value
    ON product_variant_option_values(variant_id, option_value_id);

CREATE INDEX idx_product_variant_option_values_variant_id
    ON product_variant_option_values(variant_id);

CREATE INDEX idx_product_variant_option_values_option_id
    ON product_variant_option_values(option_id);

CREATE INDEX idx_product_variant_option_values_option_value_id
    ON product_variant_option_values(option_value_id);


GRANT USAGE, SELECT ON SEQUENCE product_options_id_seq TO selectify_rw;
GRANT USAGE, SELECT ON SEQUENCE product_option_values_id_seq TO selectify_rw;

GRANT INSERT, SELECT, UPDATE, DELETE ON TABLE product_options TO selectify_rw;
GRANT SELECT ON TABLE product_options TO selectify_ro;

GRANT INSERT, SELECT, UPDATE, DELETE ON TABLE product_option_values TO selectify_rw;
GRANT SELECT ON TABLE product_option_values TO selectify_ro;

GRANT INSERT, SELECT, UPDATE, DELETE ON TABLE product_variant_option_values TO selectify_rw;
GRANT SELECT ON TABLE product_variant_option_values TO selectify_ro;

GRANT ALL ON TABLE product_options TO selectify_owner;
GRANT ALL ON TABLE product_option_values TO selectify_owner;
GRANT ALL ON TABLE product_variant_option_values TO selectify_owner;
