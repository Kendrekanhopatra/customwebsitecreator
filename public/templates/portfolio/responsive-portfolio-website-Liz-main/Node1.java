class Node{
int node;
Node.left=null;
Node.right=null;
}
public class node{
public static void main(String arg[]){
Node a=new Node(10);
NOde b=new Node(20);
Node c=new Node(30);
Node d=new Node(40);
Node e=new Node(50);
Node f=new Node(60);
  a.right=b;a.left=c;
  b.right=e;b.left=f;
}
}