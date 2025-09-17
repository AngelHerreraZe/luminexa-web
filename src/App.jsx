import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
export default function App(){
  return (<div className='app'>
    <header className='container'>
      <div className='brand'><img src='/favicon.svg' alt='Luminexa'/><span>Luminexa Digital</span></div>
      <nav><NavLink to='/'>Inicio</NavLink><NavLink to='/adventura'>AdVentura</NavLink></nav>
    </header>
    <main className='container'><Outlet/></main>
    <footer className='container'><small>© {new Date().getFullYear()} Luminexa Digital</small></footer>
  </div>) }