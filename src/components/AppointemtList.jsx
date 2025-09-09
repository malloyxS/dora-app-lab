import { useState } from "react";
import { getAppointments } from "../api/appointments";
export default function AppoinmentList(){
    const[appoinments, setAppoinments] = useState([])
    const[error, setError]=useState(null)
    useEffect(()=>{getAppointments().then(data=>setAppoinments(data)).catch(err=>setError(err.message));

    },[]);
    if(error) return <div>
        Ошибка:{error}


    </div>;
    if(!appoinments.length) return <div>Загружаем</div>
    return (
        <ul>
            {appoinments.map(a=>(
                <li key={a.appoinmentId}>
                    ID:{a.appoinmentId}, Время:{a.appoinmentTime}, Статус: {a.status || 'Не указан'}

                </li>
            ))}
        </ul>
    )

}