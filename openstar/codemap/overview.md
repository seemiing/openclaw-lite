# Đồ thị cấp thư mục

Cạnh hướng từ nơi import đến dependency; số cạnh file, gồm test và type-only. Xem graph.json để đi sâu từng thư mục.

```mermaid
flowchart LR
  extensions -->|23889| src
  extensions -->|14748| external
  src -->|14796| packages
  src -->|53008| external
  packages -->|1465| external
  packages -->|331| src
  external -->|1103| src
  external -->|1685| packages
  extensions -->|353| packages
  external -->|4| extensions
```
