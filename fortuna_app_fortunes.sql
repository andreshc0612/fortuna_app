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
-- Table structure for table `fortunes`
--

DROP TABLE IF EXISTS `fortunes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fortunes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `language` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'es',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fortunes`
--

LOCK TABLES `fortunes` WRITE;
/*!40000 ALTER TABLE `fortunes` DISABLE KEYS */;
INSERT INTO `fortunes` VALUES (1,'Tendrás un día de alegrías y buenos momentos, disfrútalos como nunca.','es','2025-11-24 06:16:30'),(2,'Concéntrate en lo que quieres lograr y ganarás. No lo olvides.','es','2025-11-24 06:16:30'),(3,'El cielo será tu límite, pues grandes acontecimientos te sucederán.','es','2025-11-24 06:16:30'),(4,'Te sentirás feliz como un niño y verás al mundo con sus ojos.','es','2025-11-24 06:16:30'),(5,'Vivirás tu vejez con comodidades y riquezas materiales.','es','2025-11-24 06:16:30'),(6,'Confía en tu suerte, que es mucha y te rodeará de prosperidad.','es','2025-11-24 06:16:30'),(7,'No todo el mundo puede recibir las mismas cosas. Sé práctico.','es','2025-11-24 06:16:30'),(8,'Te aguarda una larga y feliz vida.','es','2025-11-24 06:16:30'),(9,'Hoy es el momento de explorar: no temas.','es','2025-11-24 06:16:30'),(10,'Muy pronto serás incluido en muchas reuniones, fiestas y tertulias.','es','2025-11-24 06:16:30'),(11,'Cuando busques lo que más deseas, recuerda hacer tu mejor esfuerzo.','es','2025-11-24 06:16:30'),(12,'Tienes por delante un maravilloso día para triunfar; disfrútalo y compártelo.','es','2025-11-24 06:16:30'),(13,'Hoy serás reconocido por tus dones especiales y lograrás ser feliz por muchas horas.','es','2025-11-24 06:16:30'),(14,'Tu corazón estallará de alegría con la llegada de buenas noticias.','es','2025-11-24 06:16:30'),(15,'Mañana puede ser muy tarde para disfrutar lo que tienes hoy.','es','2025-11-24 06:16:30'),(16,'Serás promovido en tu trabajo debido a tus logros y capacidades.','es','2025-11-24 06:16:30'),(17,'Alégrate, un camino de hermosas pasiones te espera y debes transitarlo.','es','2025-11-24 06:16:30'),(18,'Nunca tendrás que preocuparte por un ingreso estable.','es','2025-11-24 06:16:30'),(19,'Hoy tendrás un día de increíble alegría y brillará tu sentido del humor.','es','2025-11-24 06:16:30'),(20,'Hoy compartirás las horas más tiernas de tu vida con alguien muy amado.','es','2025-11-24 06:16:30'),(21,'La rueda de la fortuna te favorecerá y estarás rodeado de prosperidad.','es','2025-11-24 06:16:30'),(22,'Tendrás entera satisfacción al final de esta temporada. Prepárate.','es','2025-11-24 06:16:30'),(23,'Muchos se alegrarán por tus logros y a ti te mejorará la vida.','es','2025-11-24 06:16:30');
/*!40000 ALTER TABLE `fortunes` ENABLE KEYS */;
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
