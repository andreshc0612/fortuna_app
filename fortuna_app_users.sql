-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: fortuna_app
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Nora','nora@email.com','$2y$12$xglw0YGwY4jaqolgQ9nEuOorn5dRd.gT6RO6cIyxUgbdTYtQlWrAm','2025-11-25 04:36:55','2025-11-25 04:36:55'),(2,'nnn','nn@nn.com','$2y$12$9oDSQwrvwLRWwrusFvB/7O3UZ9oOfNNvk8pZxq1zehuWx0L3PsMHG','2025-11-25 04:44:51','2025-11-25 04:44:51'),(3,'Juan','juan@hotmail.com','$2y$12$9yRVX2gBatwPG.4f5x90L.QR.ZdsssrZDYHkL.lI0KnFP4nN4VwDm','2025-11-25 05:03:53','2025-11-25 05:03:53'),(4,'Andres','xx@email.com','$2y$12$XYlz.bLhrf.MX/pbrOLZ6.cocZ4wTZG1dqs/5CtGNk24dTdMezz9y','2025-11-25 23:23:20','2025-11-25 23:23:20'),(5,'Julieta','julieta@email.com','$2y$12$h5CJM5eZHphqGThgXB.6segIyKWuCnIVNFBmTiIWQFXZLipfcAt72','2025-11-26 06:43:11','2025-11-26 06:43:11'),(6,'Horacio','horacio@email.com.ar','$2y$12$EeK.P3phomvo/kY1LulwDexAWBNgvVy0RouFX8nHbGN8P8hPmtvse','2025-11-26 21:13:14','2025-11-26 21:13:14'),(7,'bakunin','asd@gmail.com','$2y$12$2GuuZyqioEhVjoQf1/9.rO1O7MKM5NFKORYq.hryINWeNgQPNxev6','2025-11-27 01:34:21','2025-11-27 01:34:21');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-27 19:32:28
