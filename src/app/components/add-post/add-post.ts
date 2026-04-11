import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../data/category';
import { CategoryService } from '../../services/category.service';
import { PostService } from '../../services/post.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-post',
  standalone: false,
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost implements OnInit {

  categories: Category[] = [];
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private postService: PostService,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      category: ['', Validators.required],
      content: ['', [Validators.required, Validators.maxLength(2500)]],
    });
  }

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((categories) => {
      this.categories = categories;
    });
  }

  get title() { return this.form.controls['title']; }
  get category() { return this.form.controls['category']; }
  get content() { return this.form.controls['content']; }

  onSubmit(): void {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
    });

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      Toast.fire({
        icon: 'error',
        title: 'Please review your post'
      });
      return;
    }

    this.postService.create({
      title: this.title.value!,
      content: this.content.value!,
      categoryId: this.category.value!,
    }).subscribe(() => {
      Toast.fire({
        icon: 'success',
        title: 'Post Submitted Successfully'
      });
      this.router.navigate(['/']);
    });
  }
}