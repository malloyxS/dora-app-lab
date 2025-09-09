const API_URL='';
export async function getAppointments(){
    const responce = await fetch(API_URL);
    if(!responce.ok){
        throw new Error('Ошибка при получении записей');

    }
    return await responce.json
}