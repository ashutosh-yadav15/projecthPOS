import{useEffect,useRef}from'react';
export default function GoogleSignIn({onCredential,disabled}){
 const ref=useRef(null);
 useEffect(()=>{const clientId=import.meta.env.VITE_GOOGLE_CLIENT_ID;let tries=0,timer;
 function render(){if(!clientId||!ref.current||disabled)return;if(!window.google?.accounts?.id){tries++;if(tries<20)timer=window.setTimeout(render,250);return;}
 ref.current.innerHTML='';window.google.accounts.id.initialize({client_id:clientId,callback:response=>onCredential(response.credential)});
 window.google.accounts.id.renderButton(ref.current,{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:320});}
 render();return()=>window.clearTimeout(timer);
 },[onCredential,disabled]);
 if(!import.meta.env.VITE_GOOGLE_CLIENT_ID)return <p className="hint">Google sign-in is available after VITE_GOOGLE_CLIENT_ID is configured.</p>;
 return <div className="google-wrap"><div ref={ref}/></div>;
}