import {useAppDispatch} from "@/store/hooks";
import {useEffect} from "react";
import {supabase} from "@/lib/supabase";
import {setSession} from "@/store/slices/auth-slice";

export default function AuthListener({children}: {children: React.ReactNode}) {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const { data: {subscription}} = supabase.auth.onAuthStateChange((_event, session) => {
            dispatch(setSession(session));
        })

        return () => subscription.unsubscribe()
    }, [dispatch])

    return <>{children}</>
}