declare global { namespace Express { interface Request { requestId:string;admin?:{id:string;email:string;role:string} } } } export {};
