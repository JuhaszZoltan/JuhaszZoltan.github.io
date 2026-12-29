-- Csupamancs Állatmenhely: a böngészős SQL-gyakorló adatbázisa. Minden adat kitalált.
-- SQLite-változat: a COLLATE NOCASE miatt az összehasonlítás itt sem különbözteti meg a kis- és nagybetűt.

CREATE TABLE species (
    id INTEGER PRIMARY KEY,
    name VARCHAR(20) NOT NULL COLLATE NOCASE UNIQUE
);

INSERT INTO species VALUES
    (1, 'kutya'),
    (2, 'macska'),
    (3, 'nyúl'),
    (4, 'tengerimalac'),
    (5, 'papagáj');

CREATE TABLE animals (
    id INTEGER PRIMARY KEY,
    name VARCHAR(30) NOT NULL COLLATE NOCASE,
    species_id INTEGER NOT NULL,
    born_on DATE NULL,
    arrived_on DATE NOT NULL,
    weight_kg DECIMAL(4,1) NULL,
    adoption_fee INTEGER NOT NULL CHECK (adoption_fee >= 0),
    adopted_on DATE NULL,
    CONSTRAINT fk_animals_species FOREIGN KEY (species_id) REFERENCES species (id)
);

INSERT INTO animals VALUES
    (1, 'Bodri', 1, '2019-04-10', '2026-01-08', 24.5, 15000, '2026-03-14'),
    (2, 'Cirmos', 2, '2021-05-01', '2026-01-15', 4.2, 8000, NULL),
    (3, 'Zokni', 2, NULL, '2026-02-03', 3.8, 8000, '2026-02-28'),
    (4, 'Füles', 3, '2024-03-22', '2026-02-11', 2.1, 4000, NULL),
    (5, 'Morzsa', 1, '2023-09-12', '2026-03-02', 7.4, 15000, NULL),
    (6, 'Borka', 1, '2017-11-30', '2026-03-19', 31.0, 10000, NULL),
    (7, 'Kormi', 2, '2025-08-05', '2026-04-07', 2.6, 8000, '2026-04-25'),
    (8, 'Pötyi', 4, '2025-06-18', '2026-04-21', 0.9, 3000, NULL),
    (9, 'Orsó', 4, NULL, '2026-04-21', 1.0, 3000, '2026-06-06'),
    (10, 'Bodza', 1, '2022-02-14', '2026-05-12', 18.3, 15000, NULL),
    (11, 'Tigris', 2, '2020-07-09', '2026-05-30', 5.6, 8000, NULL),
    (12, 'Samu', 1, NULL, '2026-06-01', NULL, 15000, NULL),
    (13, 'Pamacs', 3, '2025-12-01', '2026-06-23', 1.7, 4000, '2026-07-11'),
    (14, 'Vakarcs', 1, '2025-10-10', '2026-08-04', 9.8, 15000, '2026-08-29'),
    (15, 'Hópihe', 2, '2016-01-20', '2026-07-20', 3.9, 0, NULL),
    (16, 'Rozi', 1, '2021-03-03', '2026-09-14', 22.0, 15000, NULL);

CREATE TABLE traits (
    id INTEGER PRIMARY KEY,
    name VARCHAR(20) NOT NULL COLLATE NOCASE UNIQUE
);

INSERT INTO traits VALUES
    (1, 'játékos'),
    (2, 'nyugodt'),
    (3, 'félénk'),
    (4, 'gyerekbarát'),
    (5, 'macskabarát'),
    (6, 'szökős');

CREATE TABLE animal_traits (
    animal_id INTEGER NOT NULL,
    trait_id INTEGER NOT NULL,
    PRIMARY KEY (animal_id, trait_id),
    CONSTRAINT fk_animal_traits_animals FOREIGN KEY (animal_id) REFERENCES animals (id) ON DELETE CASCADE,
    CONSTRAINT fk_animal_traits_traits FOREIGN KEY (trait_id) REFERENCES traits (id)
);

INSERT INTO animal_traits VALUES
    (1, 1),
    (1, 4),
    (2, 2),
    (2, 5),
    (3, 1),
    (3, 5),
    (4, 2),
    (4, 3),
    (5, 1),
    (5, 4),
    (5, 5),
    (6, 2),
    (6, 4),
    (7, 1),
    (8, 3),
    (10, 1),
    (10, 6),
    (11, 2),
    (13, 2),
    (13, 4),
    (14, 1),
    (14, 6),
    (15, 2),
    (16, 1),
    (16, 2),
    (16, 4);

CREATE TABLE volunteers (
    id INTEGER PRIMARY KEY,
    name VARCHAR(40) NOT NULL COLLATE NOCASE,
    city VARCHAR(30) NOT NULL COLLATE NOCASE,
    phone VARCHAR(20) NULL COLLATE NOCASE,
    joined_on DATE NOT NULL,
    mentor_id INTEGER NULL,
    CONSTRAINT fk_volunteers_mentors FOREIGN KEY (mentor_id) REFERENCES volunteers (id)
);

INSERT INTO volunteers VALUES
    (1, 'Halász Nóra', 'Vác', '+36 30 555 0101', '2023-02-01', NULL),
    (2, 'Bíró Máté', 'Budapest', NULL, '2023-09-15', 1),
    (3, 'Kun Lívia', 'Budapest', '+36 20 555 0103', '2024-01-10', 1),
    (4, 'Pap Dénes', 'Gödöllő', '+36 70 555 0104', '2024-06-05', 2),
    (5, 'Soós Emese', 'Vác', NULL, '2025-03-20', 2),
    (6, 'Kun Bálint', 'Budapest', '+36 30 555 0106', '2025-10-02', 3),
    (7, 'Tar Zsombor', 'Fót', NULL, '2026-05-04', 3),
    (8, 'Lázár Petra', 'Gödöllő', '+36 20 555 0108', '2026-09-01', 1);

CREATE TABLE walks (
    id INTEGER PRIMARY KEY,
    animal_id INTEGER NOT NULL,
    volunteer_id INTEGER NOT NULL,
    walked_on DATE NOT NULL,
    minutes INTEGER NOT NULL CHECK (minutes > 0),
    CONSTRAINT fk_walks_animals FOREIGN KEY (animal_id) REFERENCES animals (id) ON DELETE CASCADE,
    CONSTRAINT fk_walks_volunteers FOREIGN KEY (volunteer_id) REFERENCES volunteers (id)
);

INSERT INTO walks VALUES
    (1, 1, 1, '2026-01-10', 45),
    (2, 1, 2, '2026-01-17', 60),
    (3, 1, 2, '2026-02-14', 50),
    (4, 5, 3, '2026-03-07', 30),
    (5, 6, 1, '2026-03-21', 25),
    (6, 5, 3, '2026-03-28', 35),
    (7, 6, 4, '2026-04-11', 20),
    (8, 5, 2, '2026-04-18', 40),
    (9, 10, 2, '2026-05-16', 55),
    (10, 10, 5, '2026-05-23', 45),
    (11, 6, 1, '2026-05-30', 25),
    (12, 12, 3, '2026-06-06', 30),
    (13, 5, 6, '2026-06-20', 30),
    (14, 10, 2, '2026-06-13', 70),
    (15, 12, 4, '2026-06-27', 35),
    (16, 6, 1, '2026-07-04', 20),
    (17, 10, 7, '2026-07-18', 60),
    (18, 14, 6, '2026-08-08', 35),
    (19, 14, 2, '2026-08-15', 50),
    (20, 5, 5, '2026-08-22', 35),
    (21, 16, 3, '2026-09-19', 50),
    (22, 16, 7, '2026-09-26', 50),
    (23, 10, 2, '2026-10-03', 65),
    (24, 12, 4, '2026-10-10', 30),
    (25, 2, 3, '2026-10-10', 10);
