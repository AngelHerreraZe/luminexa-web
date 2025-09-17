import React,{useState} from 'react'
export default function LeadForm(){
 const [sent,setSent]=useState(false); const [loading,setLoading]=useState(false)
 async function onSubmit(e){e.preventDefault(); setLoading(true); window.dispatchEvent(new CustomEvent('lead_submit')); await new Promise(r=>setTimeout(r,600)); setSent(true); setLoading(false)}
 if(sent) return <div className='success'>¡Gracias! Te contactaremos.</div>
 return (<form onSubmit={onSubmit}>
   <input name='name' placeholder='Nombre' required/>
   <input name='email' type='email' placeholder='Correo' required/>
   <input name='company' placeholder='Empresa'/>
   <textarea name='notes' rows='4' placeholder='¿Qué te interesa resolver?'/>
   <button className='btn' disabled={loading}>{loading?'Enviando…':'Solicitar demo'}</button>
 </form>)
}