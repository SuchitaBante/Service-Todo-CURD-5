import { Injectable } from "@angular/core";
import { Ires, Itodo } from "../models/Itodo";
import { Observable, of, Subject } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class TodoService {

    private editObjSub$: Subject<Itodo> = new Subject<Itodo>();
    editObjcts: Observable<Itodo> = this.editObjSub$.asObservable();

    todoArr: Array<Itodo> = [

        {
            id: 1,
            todoItem: 'Prepare Spring Boot Notes',
            category: 'Study'
        },
        {
            id: 2,
            todoItem: 'Buy Groceries',
            category: 'Personal'
        },
        {
            id: 3,
            todoItem: 'Complete Office Task',
            category: 'Work'
        },
        {
            id: 4,
            todoItem: 'Practice Angular',
            category: 'Study'
        },
        {
            id: 5,
            todoItem: 'Pay Electricity Bill',
            category: 'Personal'
        }
    ];


    fetchAllTodos(): Observable<Itodo[]> {
        return of(this.todoArr);
    }
    createNewTodo(newObj: Itodo): Observable<Ires<Itodo>> {
        this.todoArr.unshift(newObj);
        return of({
            msg: `New todo with id ${newObj.id} is Added Successfully...!`,
            data: newObj,
        });

    }
    emitEditobj(editObj: Itodo) {
        this.editObjSub$.next(editObj)
    }

    updateTodo(updateObj: Itodo): Observable<Ires<Itodo>> {
        let GETINDEX = this.todoArr.findIndex((t) => t.id === updateObj.id);
        this.todoArr[GETINDEX] = updateObj;
        return of({
            msg: `Todo with id ${updateObj.id} is Updated Successfully..!`,
            data: updateObj,
        })
    }
    removeTodo(removeId: number) {
        let GETINDEX = this.todoArr.findIndex((t) => t.id === removeId);
        let arr = this.todoArr.splice(GETINDEX, 1);
        return of({
            msg: `The Todo with id ${removeId} is Removed Successfully..!!!`,
            data: [0],

        })
    }
}

