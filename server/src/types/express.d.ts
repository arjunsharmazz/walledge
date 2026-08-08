declare global { namespace Express { interface Request { requestId:string;user?:{id:string;email:string;role:'CUSTOMER'|'ADMIN'};admin?:{id:string;email:string;role:string} } } } export {};
