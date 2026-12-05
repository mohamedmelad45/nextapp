import{NextAuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { jwtDecode } from "jwt-decode";
import { TokenUserI } from "@/interfaces/token";

export const authOptions : NextAuthOptions = {
    pages:{
        signIn:"/login"
    },
providers:[
    Credentials({
        name:"credentials",
        credentials:{email:{} , password:{}},
        authorize: async(credentials)=>{
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/signin`,{
                method:"POST",
                body:JSON.stringify(credentials),
                headers:{
                    "content-type" : "application/json"
                }
                
            })
        const data = await response.json()
        console.log(data);
        if(data.message == "success"){
            const decodedToken:TokenUserI = jwtDecode(data.token);

            return{
                id:decodedToken.id,
                user:data.user,
                token:data.token
            }
        }
        else{
            throw new Error(data.message || "wrong credentails")
        }
        
        }

    })
],callbacks:{
     async jwt({ token, user}) { // token obj empty we set inside it user then we create user interface
     if(user){
        token.user = user.user;
        token.token = user.token;
     }
     return token
    },  session({ session, token }) { // its return the specific parts we want use from the token (after we set it from user)
    if(token){
        session.user = token.user  //session obj empty we set inside it the specific parts we need from token like name(user in general)
    }
    return session
    }
}
}