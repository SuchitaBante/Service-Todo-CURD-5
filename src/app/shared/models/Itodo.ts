export interface Itodo{
    id: number;
    todoItem: string;
    category: string;
}

export interface Ires <T>{
    msg: string;
    data: Itodo;
}