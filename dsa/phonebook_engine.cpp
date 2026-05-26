#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string name;
    string phone;
};

// convert to lowercase
char toLower(char c) {
    if (c >= 'A' && c <= 'Z') return c + 32;
    return c;
}

// compare strings (ignore case)
int compareStringsIgnoreCase(string a, string b) {
    int n = min(a.length(), b.length());
    for (int i = 0; i < n; i++) {
        char c1 = toLower(a[i]);
        char c2 = toLower(b[i]);
        if (c1 < c2) return -1;
        if (c1 > c2) return 1;
    }
    if (a.length() == b.length()) return 0;
    return (a.length() < b.length()) ? -1 : 1;
}

// check substring
bool contains(string s, string q) {
    for (int i = 0; i <= (int)s.length() - (int)q.length(); i++) {
        bool ok = true;
        for (int j = 0; j < q.length(); j++) {
            if (toLower(s[i+j]) != toLower(q[j])) {
                ok = false; break;
            }
        }
        if (ok) return true;
    }
    return false;
}

// merge
void merge(Contact a[], int l, int m, int r) {
    int n1 = m-l+1, n2 = r-m;
    Contact *L = new Contact[n1], *R = new Contact[n2];

    for(int i=0;i<n1;i++) L[i]=a[l+i];
    for(int j=0;j<n2;j++) R[j]=a[m+1+j];

    int i=0,j=0,k=l;
    while(i<n1 && j<n2) {
        if(compareStringsIgnoreCase(L[i].name,R[j].name)<=0)
            a[k++]=L[i++];
        else
            a[k++]=R[j++];
    }
    while(i<n1) a[k++]=L[i++];
    while(j<n2) a[k++]=R[j++];

    delete[] L; delete[] R;
}

// merge sort
void mergeSort(Contact a[], int l, int r) {
    if(l<r){
        int m=(l+r)/2;
        mergeSort(a,l,m);
        mergeSort(a,m+1,r);
        merge(a,l,m,r);
    }
}

// linear search
int linearSearch(Contact a[], int n, string q, Contact res[]) {
    int cnt=0;
    for(int i=0;i<n;i++){
        if(contains(a[i].name,q) || contains(a[i].phone,q)){
            res[cnt++]=a[i];
        }
    }
    return cnt;
}

// binary search
int binarySearch(Contact a[], int n, string q, Contact res[]) {
    int l=0,h=n-1,first=-1;

    while(l<=h){
        int m=(l+h)/2;
        string sub=a[m].name.substr(0,q.length());
        int cmp=compareStringsIgnoreCase(sub,q);

        if(cmp==0){ first=m; h=m-1; }
        else if(cmp<0) l=m+1;
        else h=m-1;
    }

    if(first==-1) return 0;

    int cnt=0;
    for(int i=first;i<n;i++){
        string sub=a[i].name.substr(0,q.length());
        if(compareStringsIgnoreCase(sub,q)==0)
            res[cnt++]=a[i];
        else break;
    }
    return cnt;
}