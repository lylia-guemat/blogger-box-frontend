import { Component, OnInit } from '@angular/core';
import { Post } from '../../data/post';
import { Observable } from 'rxjs';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  standalone: false,
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit {

  posts$: Observable<Post[]> = new Observable();

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.posts$ = this.postService.getPosts();
  }
}
