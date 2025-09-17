import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){return (<section className='hero'>
  <h1>Luminexa Digital</h1><p>Transformamos anuncios en experiencias que brillan.</p>
  <div className='grid'>
    <div className='card'><h3>Experiencias inmersivas</h3><p>Mini-juegos, AR y retos sociales.</p></div>
    <div className='card'><h3>AdVentura</h3><p>Convierte cada campaña en una aventura.</p><Link className='btn' to='/adventura'>Conocer AdVentura</Link></div>
    <div className='card'><h3>Medición</h3><p>Eventos clave y analítica.</p></div>
  </div></section>) }