import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { TodoService } from '../../services/todoservice.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  getAllTodos!: Itodo[]
  constructor(private _todoService: TodoService, private _matDialog: MatDialog) { }
  ngOnInit(): void {
    this.getall();
  }

  trackBtFun(index: number , item: Itodo) {
    return item.id

  }

  getall() {
    this._todoService.fetchAllTodos().subscribe((data) => {
      this.getAllTodos = data;
    });
  }
  onEditTodo(editObj: Itodo) {
    this._todoService.emitEditobj(editObj);
  }




  onRemoveTodo(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure you want to remove todo with id ${removeId}..?`;
    let matDialogRef = this._matDialog.open(GetConfirmComponent, config);
    matDialogRef.afterClosed().subscribe(getConfim => {
      if (getConfim === true){
        this._todoService.removeTodo(removeId);
      }
    })
  }


}

