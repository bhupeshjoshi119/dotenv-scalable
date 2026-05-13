import {loadEnvFile} from 'node:process';

process.loadEnvFile();


export function port(){
    const PORT=process.env.PORT || 8000;
    return PORT;
}
