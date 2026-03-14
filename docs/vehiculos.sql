-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 14-03-2026 a las 16:34:48
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `tallervehiculos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `vehiculos`
--

CREATE TABLE `vehiculos` (
  `placa` int(11) NOT NULL,
  `descripcion` varchar(45) NOT NULL,
  `cilindraje` int(11) NOT NULL,
  `marca` varchar(45) NOT NULL,
  `modelo` int(11) NOT NULL,
  `fotografia` varchar(255) NOT NULL,
  `observaciones` varchar(45) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `vehiculos`
--

INSERT INTO `vehiculos` (`placa`, `descripcion`, `cilindraje`, `marca`, `modelo`, `fotografia`, `observaciones`) VALUES
(12345, 'actualizaaaaaaaaaaa', 125, 'actualizaaaaaaaaaaa', 2024, 'no foto', 'actualizaaaaaaaaaaa'),
(321, 'descripcion 2', 123, 'yamaha', 2039, 'foto', 'observaciones'),
(3433, 'melooooooooooooooo yaaaaaaaaaaaa', 125, 'melooooooooooooooo', 2024, 'no melooooooooooooooo', 'melooooooooooooooo'),
(3433, 'nos eeeeeeeee', 125, 'susuko', 2024, 'no foto', 'repotenciada');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
