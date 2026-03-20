-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Mar 20, 2026 at 10:53 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `menu_saas`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `tenant_id`, `name`, `display_order`, `is_active`, `createdAt`, `updatedAt`) VALUES
('08679f7c-0319-44df-aac6-0d674101d530', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Coffees', 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('0c10e450-f127-47a3-8b88-51533e663e0d', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Beverages', 4, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('0dab0b73-3ab9-4b32-acd5-6f32ae49c3c9', '69069b78-73f2-4603-830f-bfc2fad620ec', 'South Indian Meals', 3, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('3968c5c1-3e72-43ab-8f8c-27a3c680b5be', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Pastries & Bakes', 2, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('7408e257-ea50-4235-9069-6c089a3bb436', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Breakfast', 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('89aa8c58-2682-4fcb-bfdb-933143c16cc9', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Traditional Dosas', 2, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `InventoryItems`
--

CREATE TABLE `InventoryItems` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `supplier_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `sku` varchar(255) DEFAULT NULL,
  `unit` varchar(255) NOT NULL DEFAULT 'unit',
  `current_stock` decimal(10,2) NOT NULL DEFAULT 0.00,
  `low_stock_threshold` decimal(10,2) NOT NULL DEFAULT 5.00,
  `cost_per_unit` decimal(10,2) DEFAULT 0.00,
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `InventoryItems`
--

INSERT INTO `InventoryItems` (`id`, `tenant_id`, `supplier_id`, `name`, `sku`, `unit`, `current_stock`, `low_stock_threshold`, `cost_per_unit`, `is_active`, `createdAt`, `updatedAt`) VALUES
('89fb5a27-315a-4797-a433-93766bfc79a5', '69069b78-73f2-4603-830f-bfc2fad620ec', 'a74c13c0-1404-4f6f-bab9-14c7d3b6cba4', 'Urad Dal', 'DAL-UD-10', 'kg', 45.00, 15.00, 130.00, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('dc681e89-dd24-491d-8ddf-329cd742d7d5', '69069b78-73f2-4603-830f-bfc2fad620ec', '0808d34c-5d07-47b8-add9-b6ef70edfdff', 'Pure Cow Ghee', 'GHEE-1L', 'L', 8.50, 3.00, 650.00, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('ebe93e4d-d75e-49f3-a4f2-c69c616efe0a', '69069b78-73f2-4603-830f-bfc2fad620ec', 'a74c13c0-1404-4f6f-bab9-14c7d3b6cba4', 'Sona Masuri Rice', 'RICE-SM-25', 'kg', 150.00, 30.00, 55.00, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('ff48f421-9606-4ee9-95df-e8c934d8ba1b', '69069b78-73f2-4603-830f-bfc2fad620ec', 'bb15ec98-8642-48c5-a97f-eacd892a3439', 'Filter Coffee Powder (80:20)', 'COFFEE-8020', 'kg', 4.00, 2.00, 450.00, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `menu_items`
--

CREATE TABLE `menu_items` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `category_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `section_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_available` tinyint(1) DEFAULT 1,
  `display_order` int(11) DEFAULT 0,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menu_items`
--

INSERT INTO `menu_items` (`id`, `tenant_id`, `category_id`, `section_id`, `name`, `description`, `price`, `image_url`, `is_available`, `display_order`, `createdAt`, `updatedAt`) VALUES
('0502a92b-7d89-43c2-bd5f-e57228eca5da', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', 'dd81bd6a-60b9-478e-a9f3-f5d5ad0f5420', 'Uddina Vada', 'Crispy medu vada with sambar dip', 35.00, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('096f8461-63f3-464e-913d-08005510ef38', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', 'dd81bd6a-60b9-478e-a9f3-f5d5ad0f5420', 'Maddur Vada', 'Crispy fried snack with onion and semolina', 30.00, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('2f99835c-86d9-47a4-9704-65564ddac1b3', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', '4e1d4fdd-73f2-4d09-b918-50ee7f12c046', 'Cold Brew', '16-hour slow-steeped cold brew', 4.50, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('32fc99f4-adb8-4cd7-8dfc-f269ec32b23e', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', '05831703-430a-4793-896d-0ff708fb1a73', 'Puliyogare', 'Traditional tamarind rice', 60.00, NULL, 1, 4, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('364bd063-071d-4dd2-9873-5023075fab58', '69069b78-73f2-4603-830f-bfc2fad620ec', '0c10e450-f127-47a3-8b88-51533e663e0d', NULL, 'Badam Milk', 'Warm milk enriched with crushed almonds and saffron', 40.00, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('3ce87a73-75da-40a4-bd3b-91392b4b1bd6', '69069b78-73f2-4603-830f-bfc2fad620ec', '0dab0b73-3ab9-4b32-acd5-6f32ae49c3c9', NULL, 'South Indian Mini Meal', 'Rice, Sambar, Rasam, Palya, Papad, and Curd', 120.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('3e5083bc-ce0b-43f5-9a07-865bc5168e81', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '3968c5c1-3e72-43ab-8f8c-27a3c680b5be', NULL, 'Chocolate Brownie', 'Rich fudgy brownie with walnuts', 4.50, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('61be1752-b05b-441f-855e-d97112901153', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', '05831703-430a-4793-896d-0ff708fb1a73', 'Chow Chow Bath', 'Combination of spicy Khara Bath and sweet Kesari Bath', 65.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('635d8b22-0378-4879-98d8-aaf4b66ca0e4', '69069b78-73f2-4603-830f-bfc2fad620ec', '89aa8c58-2682-4fcb-bfdb-933143c16cc9', NULL, 'Rava Dosa', 'Crispy semolina dosa with onions, cumin, and green chillies', 85.00, NULL, 1, 4, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('63bb7d4f-746d-4a95-a43c-2a4938bff3e9', '69069b78-73f2-4603-830f-bfc2fad620ec', '0dab0b73-3ab9-4b32-acd5-6f32ae49c3c9', NULL, 'South Indian Full Meal', 'Poori, Sweet, Rice, Sambar, Rasam, 2 Palyas, Majjige, and Beeda', 180.00, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('65d67404-ee69-443f-bc41-411b57d8d6ab', '69069b78-73f2-4603-830f-bfc2fad620ec', '89aa8c58-2682-4fcb-bfdb-933143c16cc9', NULL, 'Plain Dosa', 'Classic crispy rice crepe roasted with ghee', 60.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('716f8064-0911-4a23-9172-e2717b6081fa', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', 'dd81bd6a-60b9-478e-a9f3-f5d5ad0f5420', 'Thatte Idli', 'Soft plate-sized idli served with coconut chutney and sambar', 40.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('72d5f5c1-ee74-458a-81b9-81335e04c354', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', '4e1d4fdd-73f2-4d09-b918-50ee7f12c046', 'Iced Latte', 'Chilled espresso with cold milk', 5.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('80645d35-c6cc-4725-8f61-8c5881aff6d1', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', '05831703-430a-4793-896d-0ff708fb1a73', 'Shavige Bath', 'Vermicelli upma with lemon and peanuts', 50.00, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('81018680-54d3-4579-acde-21465dc4bd96', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', '071e3e95-68ed-4694-8e87-39df08850cab', 'Espresso', 'Rich single shot', 3.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('8ae030bd-3634-4023-9793-a936d7e09548', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '3968c5c1-3e72-43ab-8f8c-27a3c680b5be', NULL, 'Blueberry Muffin', 'Freshly baked with real blueberries', 3.99, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('8d8a350f-f1ed-4b7b-8588-37812ad14179', '69069b78-73f2-4603-830f-bfc2fad620ec', '0c10e450-f127-47a3-8b88-51533e663e0d', NULL, 'Filter Coffee', 'Strong, frothy traditional South Indian drip coffee', 25.00, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('92d84a13-0cc2-4062-907b-c2881878d10b', '69069b78-73f2-4603-830f-bfc2fad620ec', '89aa8c58-2682-4fcb-bfdb-933143c16cc9', NULL, 'Butter Masala Dosa', 'Crispy dosa layered with red chutney, potato palya, and generous butter', 90.00, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('951714e8-0d90-4694-8e5b-e2fec62bda89', '69069b78-73f2-4603-830f-bfc2fad620ec', '0c10e450-f127-47a3-8b88-51533e663e0d', NULL, 'Tea', 'Cardamom and ginger infused hot tea', 20.00, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('9e48214b-5262-4e38-af10-c3f6ae411d7b', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', '071e3e95-68ed-4694-8e87-39df08850cab', 'Flat White', 'Double espresso with velvety microfoam', 4.50, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('c6ec238f-e273-4324-bcab-4e0abd97bb51', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', '05831703-430a-4793-896d-0ff708fb1a73', 'Bisibele Bath', 'Hot lentil rice dish with pure ghee and boondi topping', 70.00, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('cdc6b0c7-961f-43ee-b0ae-7194fe814625', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '3968c5c1-3e72-43ab-8f8c-27a3c680b5be', NULL, 'Croissant', 'Flaky French butter croissant', 3.50, NULL, 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('d1ee8e74-17de-4d93-94b6-f8ed491931f7', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', '071e3e95-68ed-4694-8e87-39df08850cab', 'Cappuccino', 'Espresso with steamed milk foam', 4.50, NULL, 1, 2, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('f0337c87-ef81-4f53-b8c3-ae1901955411', '69069b78-73f2-4603-830f-bfc2fad620ec', '89aa8c58-2682-4fcb-bfdb-933143c16cc9', NULL, 'Set Dosa', 'Set of 3 soft, spongy dosas served with saagu', 75.00, NULL, 1, 3, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `menu_item_tags`
--

CREATE TABLE `menu_item_tags` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `menu_item_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `tag_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menu_item_tags`
--

INSERT INTO `menu_item_tags` (`id`, `menu_item_id`, `tag_id`) VALUES
('9f88203d-1294-44fc-853b-3c4756abe662', '2f99835c-86d9-47a4-9704-65564ddac1b3', 'bba6f7aa-7885-4919-af03-84b5c4b2033e'),
('3c9096ad-6b86-4ae9-b9ae-e0b63905c4d9', '2f99835c-86d9-47a4-9704-65564ddac1b3', 'c96c9885-8123-45ab-8566-2a81f129ee12'),
('30e680dd-2c45-4bd0-82ce-96dd0c79e81d', '32fc99f4-adb8-4cd7-8dfc-f269ec32b23e', '0c38ce68-d239-440c-985e-ddcb2fef429a'),
('bf2ed103-fe53-42fe-915b-411a23f89b79', '32fc99f4-adb8-4cd7-8dfc-f269ec32b23e', '439c76ff-fcd3-4721-8f2b-94d62254ced0'),
('31f3368a-79f5-44ea-a962-2d23b033db5e', '61be1752-b05b-441f-855e-d97112901153', 'f9ecbcfa-0242-454e-a014-578e94f0d01c'),
('572dd7cf-9259-4303-a6c5-0b4e2b92d6b5', '63bb7d4f-746d-4a95-a43c-2a4938bff3e9', 'e0ec07d7-d0e8-494a-b0d2-445dc198631d'),
('3f67e14e-1a7f-47d1-8a95-31b1ca46fa57', '716f8064-0911-4a23-9172-e2717b6081fa', 'e0ec07d7-d0e8-494a-b0d2-445dc198631d'),
('8844fac7-d87c-4999-82c2-dab568441051', '716f8064-0911-4a23-9172-e2717b6081fa', 'f9ecbcfa-0242-454e-a014-578e94f0d01c'),
('913f4b83-4866-449f-b3de-693264b57d05', '81018680-54d3-4579-acde-21465dc4bd96', 'bba6f7aa-7885-4919-af03-84b5c4b2033e'),
('cf80fa79-1fbd-4cae-9689-a66df9e21908', '81018680-54d3-4579-acde-21465dc4bd96', 'cd4a5699-51ab-4bcd-9f0f-55af76ed515e'),
('b69f731f-ea71-4183-81fa-4e4aedbab39d', '8d8a350f-f1ed-4b7b-8588-37812ad14179', 'e0ec07d7-d0e8-494a-b0d2-445dc198631d'),
('bdf6d506-5ba6-499a-87e2-ec57145bdb9b', '92d84a13-0cc2-4062-907b-c2881878d10b', 'e0ec07d7-d0e8-494a-b0d2-445dc198631d'),
('921d1638-b472-4f53-9cd6-eadc162c3eea', '92d84a13-0cc2-4062-907b-c2881878d10b', 'e91ed971-d7d6-4ed7-8488-fc829f5fb5e5'),
('7577367c-54bc-40c0-a82f-b99ff0546e78', 'cdc6b0c7-961f-43ee-b0ae-7194fe814625', 'bba6f7aa-7885-4919-af03-84b5c4b2033e');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `table_number` varchar(255) DEFAULT NULL,
  `status` enum('PENDING','PREPARING','READY','COMPLETED','CANCELLED') DEFAULT 'PENDING',
  `payment_status` enum('UNPAID','PAID') DEFAULT 'UNPAID',
  `total_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `notes` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `tenant_id`, `customer_name`, `table_number`, `status`, `payment_status`, `total_amount`, `notes`, `createdAt`, `updatedAt`) VALUES
('dd13363d-d698-44f8-af94-6440ed8d8dcf', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Neha S.', '12', 'COMPLETED', 'PAID', 110.00, NULL, '2026-03-19 10:06:44', '2026-03-20 08:16:37'),
('e301176c-5d99-4c52-834a-c76e84559912', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Rahul K.', '3', 'READY', 'UNPAID', 155.00, NULL, '2026-03-19 10:06:44', '2026-03-20 08:16:21'),
('fc83a043-c6e2-4255-862c-ebee250357ba', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Vikram', 'Takeaway', 'READY', 'PAID', 50.00, NULL, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `order_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `menu_item_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `unit_price` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `menu_item_id`, `quantity`, `unit_price`, `subtotal`, `notes`, `createdAt`, `updatedAt`) VALUES
('0980c9fd-4ada-4da7-976d-822bde364194', 'dd13363d-d698-44f8-af94-6440ed8d8dcf', '8d8a350f-f1ed-4b7b-8588-37812ad14179', 1, 25.00, 25.00, NULL, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('2f78dca4-dc6a-4f5c-84aa-808079b7c803', 'fc83a043-c6e2-4255-862c-ebee250357ba', '8d8a350f-f1ed-4b7b-8588-37812ad14179', 2, 25.00, 50.00, NULL, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('658bf5ee-eab5-437a-bb79-049e4b511b46', 'dd13363d-d698-44f8-af94-6440ed8d8dcf', '635d8b22-0378-4879-98d8-aaf4b66ca0e4', 1, 85.00, 85.00, NULL, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('6be33f89-0077-48cb-b57c-ab35b5a7b090', 'e301176c-5d99-4c52-834a-c76e84559912', 'f0337c87-ef81-4f53-b8c3-ae1901955411', 1, 75.00, 75.00, NULL, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('7913c46b-1934-44e3-8247-8cd8d94b3c36', 'e301176c-5d99-4c52-834a-c76e84559912', '716f8064-0911-4a23-9172-e2717b6081fa', 2, 40.00, 80.00, 'Extra chutney', '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `sections`
--

CREATE TABLE `sections` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `category_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sections`
--

INSERT INTO `sections` (`id`, `tenant_id`, `category_id`, `name`, `display_order`, `is_active`, `createdAt`, `updatedAt`) VALUES
('05831703-430a-4793-896d-0ff708fb1a73', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', 'Baths & Rice Items', 2, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('071e3e95-68ed-4694-8e87-39df08850cab', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', 'Hot', 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('4e1d4fdd-73f2-4d09-b918-50ee7f12c046', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', '08679f7c-0319-44df-aac6-0d674101d530', 'Iced', 2, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('dd81bd6a-60b9-478e-a9f3-f5d5ad0f5420', '69069b78-73f2-4603-830f-bfc2fad620ec', '7408e257-ea50-4235-9069-6c089a3bb436', 'Idli & Vada', 1, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `StockAdjustments`
--

CREATE TABLE `StockAdjustments` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `inventory_item_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `change_amount` decimal(10,2) NOT NULL COMMENT 'Positive for adding stock, negative for removing',
  `reason` varchar(255) NOT NULL,
  `notes` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `StockAdjustments`
--

INSERT INTO `StockAdjustments` (`id`, `tenant_id`, `inventory_item_id`, `change_amount`, `reason`, `notes`, `createdAt`, `updatedAt`) VALUES
('195f9c60-cb38-4c77-9980-cedb42d9ef63', '69069b78-73f2-4603-830f-bfc2fad620ec', 'dc681e89-dd24-491d-8ddf-329cd742d7d5', 8.50, 'delivery', 'Initial stock setup', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('46b7c087-7557-4458-bf37-da6486206a74', '69069b78-73f2-4603-830f-bfc2fad620ec', 'ff48f421-9606-4ee9-95df-e8c934d8ba1b', 4.00, 'delivery', 'Initial stock setup', '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `Suppliers`
--

CREATE TABLE `Suppliers` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `contact_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Suppliers`
--

INSERT INTO `Suppliers` (`id`, `tenant_id`, `name`, `contact_name`, `email`, `phone`, `is_active`, `createdAt`, `updatedAt`) VALUES
('0808d34c-5d07-47b8-add9-b6ef70edfdff', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Nandini Dairy', 'Srinivas', 'supply@nandini.com', '9012345678', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('a74c13c0-1404-4f6f-bab9-14c7d3b6cba4', '69069b78-73f2-4603-830f-bfc2fad620ec', 'KKR Rice Traders', 'Kumar', 'orders@kkrrice.com', '9876543210', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('bb15ec98-8642-48c5-a97f-eacd892a3439', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Cothas Coffee', 'Raghu', 'sales@cothas.com', '9988776655', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `tags`
--

CREATE TABLE `tags` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `color` varchar(7) NOT NULL DEFAULT '#667eea',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tags`
--

INSERT INTO `tags` (`id`, `tenant_id`, `name`, `color`, `createdAt`, `updatedAt`) VALUES
('0c38ce68-d239-440c-985e-ddcb2fef429a', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Gluten-Free', '#8b5cf6', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('439c76ff-fcd3-4721-8f2b-94d62254ced0', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Vegan', '#22c55e', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('bba6f7aa-7885-4919-af03-84b5c4b2033e', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Popular', '#f59e0b', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('c96c9885-8123-45ab-8566-2a81f129ee12', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Dairy-Free', '#8b5cf6', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('cd4a5699-51ab-4bcd-9f0f-55af76ed515e', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Organic', '#22c55e', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('e0ec07d7-d0e8-494a-b0d2-445dc198631d', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Must Try', '#ec4899', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('e91ed971-d7d6-4ed7-8488-fc829f5fb5e5', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Spicy', '#ef4444', '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('f9ecbcfa-0242-454e-a014-578e94f0d01c', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Chef\'s Pick', '#f59e0b', '2026-03-19 10:06:44', '2026-03-19 10:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `tenants`
--

CREATE TABLE `tenants` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `views` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tenants`
--

INSERT INTO `tenants` (`id`, `name`, `slug`, `views`, `is_active`, `createdAt`, `updatedAt`) VALUES
('0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'The Brew Barn', 'brew-barn', 0, 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('69069b78-73f2-4603-830f-bfc2fad620ec', 'South Kitchen', 'south-kitchen', 2, 1, '2026-03-19 10:06:44', '2026-03-20 08:14:52');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `tenant_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('OWNER','STAFF','ADMIN') NOT NULL DEFAULT 'STAFF',
  `is_active` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `tenant_id`, `name`, `email`, `password_hash`, `role`, `is_active`, `createdAt`, `updatedAt`) VALUES
('4ba94ec7-0bf0-492a-913e-78fa54f6f210', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Kiran Kumar', 'admin@southkitchen.com', '$2b$10$EcK50QrGIY.Ry3o/ZUZoP.yaYtp3lc4Y/yHf4KU35s8naeW5SfHmm', 'ADMIN', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('9529cee4-9eb4-4bad-b21c-705eca3aa65b', '0473cbd0-06e8-4b2d-a957-e8a4cc43fb96', 'Sarah Mitchell', 'owner@brewbarn.com', '$2b$10$EcK50QrGIY.Ry3o/ZUZoP.yaYtp3lc4Y/yHf4KU35s8naeW5SfHmm', 'OWNER', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('98746ab8-51ee-4d01-b3b2-fbed93bd4010', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Sanjay Prabhakar', 'owner@southkitchen.com', '$2b$10$EcK50QrGIY.Ry3o/ZUZoP.yaYtp3lc4Y/yHf4KU35s8naeW5SfHmm', 'OWNER', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44'),
('98868909-0b4b-4b55-a5ee-6dbd492b8731', '69069b78-73f2-4603-830f-bfc2fad620ec', 'Ramesh Ravi', 'staff@southkitchen.com', '$2b$10$EcK50QrGIY.Ry3o/ZUZoP.yaYtp3lc4Y/yHf4KU35s8naeW5SfHmm', 'STAFF', 1, '2026-03-19 10:06:44', '2026-03-19 10:06:44');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categories_tenant_id` (`tenant_id`);

--
-- Indexes for table `InventoryItems`
--
ALTER TABLE `InventoryItems`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tenant_id` (`tenant_id`),
  ADD KEY `supplier_id` (`supplier_id`);

--
-- Indexes for table `menu_items`
--
ALTER TABLE `menu_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `menu_items_tenant_id` (`tenant_id`),
  ADD KEY `menu_items_category_id` (`category_id`),
  ADD KEY `menu_items_section_id` (`section_id`);

--
-- Indexes for table `menu_item_tags`
--
ALTER TABLE `menu_item_tags`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `menu_item_tags_tag_id_menu_item_id_unique` (`menu_item_id`,`tag_id`),
  ADD KEY `tag_id` (`tag_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `orders_tenant_id` (`tenant_id`),
  ADD KEY `orders_status` (`status`),
  ADD KEY `orders_created_at` (`createdAt`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_items_order_id` (`order_id`),
  ADD KEY `menu_item_id` (`menu_item_id`);

--
-- Indexes for table `sections`
--
ALTER TABLE `sections`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sections_tenant_id` (`tenant_id`),
  ADD KEY `sections_category_id` (`category_id`);

--
-- Indexes for table `StockAdjustments`
--
ALTER TABLE `StockAdjustments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tenant_id` (`tenant_id`),
  ADD KEY `inventory_item_id` (`inventory_item_id`);

--
-- Indexes for table `Suppliers`
--
ALTER TABLE `Suppliers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tenant_id` (`tenant_id`);

--
-- Indexes for table `tags`
--
ALTER TABLE `tags`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tags_tenant_id` (`tenant_id`);

--
-- Indexes for table `tenants`
--
ALTER TABLE `tenants`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD UNIQUE KEY `slug_2` (`slug`),
  ADD UNIQUE KEY `slug_3` (`slug`),
  ADD UNIQUE KEY `slug_4` (`slug`),
  ADD UNIQUE KEY `slug_5` (`slug`),
  ADD UNIQUE KEY `slug_6` (`slug`),
  ADD UNIQUE KEY `slug_7` (`slug`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `email_2` (`email`),
  ADD UNIQUE KEY `email_3` (`email`),
  ADD UNIQUE KEY `email_4` (`email`),
  ADD UNIQUE KEY `email_5` (`email`),
  ADD KEY `tenant_id` (`tenant_id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `InventoryItems`
--
ALTER TABLE `InventoryItems`
  ADD CONSTRAINT `inventoryitems_ibfk_10` FOREIGN KEY (`supplier_id`) REFERENCES `Suppliers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `inventoryitems_ibfk_9` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `menu_items`
--
ALTER TABLE `menu_items`
  ADD CONSTRAINT `menu_items_ibfk_13` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `menu_items_ibfk_14` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `menu_items_ibfk_15` FOREIGN KEY (`section_id`) REFERENCES `sections` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `menu_item_tags`
--
ALTER TABLE `menu_item_tags`
  ADD CONSTRAINT `menu_item_tags_ibfk_10` FOREIGN KEY (`tag_id`) REFERENCES `tags` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `menu_item_tags_ibfk_9` FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_10` FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_9` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `sections`
--
ALTER TABLE `sections`
  ADD CONSTRAINT `sections_ibfk_10` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `sections_ibfk_9` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `StockAdjustments`
--
ALTER TABLE `StockAdjustments`
  ADD CONSTRAINT `stockadjustments_ibfk_10` FOREIGN KEY (`inventory_item_id`) REFERENCES `InventoryItems` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE,
  ADD CONSTRAINT `stockadjustments_ibfk_9` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `Suppliers`
--
ALTER TABLE `Suppliers`
  ADD CONSTRAINT `suppliers_ibfk_1` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `tags`
--
ALTER TABLE `tags`
  ADD CONSTRAINT `tags_ibfk_1` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
