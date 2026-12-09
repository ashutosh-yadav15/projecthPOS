import{createContext,useCallback,useContext,useEffect,useState}from'react';import{api}from'../api.js';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const[user,setUser]=useState(null),[tenant,setTenant]=useState(null),[loading,setLoading]=useState(true);
 const refreshSession=useCallback(async()=>{try{const r=await api.get('/auth/me');setUser(r.user);setTenant(r.tenant);}catch{setUser(null);setTenant(null);}finally{setLoading(false);}},[]);
 useEffect(()=>{refreshSession();},[refreshSession]);
 const signIn=useCallback(async(payload,path)=>{const r=await api.post(path,payload);setUser(r.user);if(r.tenant)setTenant(r.tenant);else{const session=await api.get('/auth/me');setTenant(session.tenant);}return r;},[]);
 const signOut=useCallback(async()=>{await api.post('/auth/logout',{});setUser(null);setTenant(null);},[]);
 return <AuthContext.Provider value={{user,tenant,loading,signIn,signOut,refreshSession}}>{children}</AuthContext.Provider>;
}
export function useAuth(){const v=useContext(AuthContext);if(!v)throw new Error('useAuth must be used inside AuthProvider');return v;}