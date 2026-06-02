import { trigger } from '@angular/animations';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../services/todoservice.service';
import { SnackBarService } from '../../services/snackBar';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  isInEditMode: boolean = false
  constructor(private _todoService: TodoService, private _snackBar: SnackBarService) { }

  ngOnInit(): void {
    this.editObj();
  }

  @ViewChild('todoForm') todoForm!: NgForm

  editObjToPatch!: Itodo



  onAddTodo() {
    if (this.todoForm.valid) {
      let NEW_OBJ = {
        ...this.todoForm.value,
        id: Date.now(),
      };
      this._todoService.createNewTodo(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg);
          this.todoForm.reset();
        },
        error: (err) => {
          this._snackBar.openSnackBar(err);

        },
      });

    }

  }
  editObj() {
    this._todoService.editObjcts.subscribe({
      next: (data) => {
        this.todoForm.form.patchValue(data);
        this.isInEditMode = true;
        this.editObjToPatch = data;
      }
    }
    )

  }


  onUpdateTodo() {
    if (this.todoForm.valid) {
      let UPDATED_OBJ: Itodo = {
        ...this.todoForm.value,
        id: this.editObjToPatch.id,
      };
      this._todoService.updateTodo(UPDATED_OBJ).subscribe({
        next: data => {
          this._snackBar.openSnackBar(data.msg);
          this.todoForm.reset();
          this.isInEditMode = false;
        },
        error: err => {
          this._snackBar.openSnackBar(err)
        }
      })
    }

  }



}