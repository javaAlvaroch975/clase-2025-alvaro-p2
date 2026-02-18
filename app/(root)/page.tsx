import React from "react";
import ProductList from "@/components/shared/header/product/product-list";
//import sampleData from "@/db/sample-data";
import { getLatestProducts } from "@/lib/actions/product.actions";
import { Product } from "@/types/Product";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const data = (await getLatestProducts()) as unknown as Product[];
  return (
    <div className="wrapper">
      <div className="mb-4 flex justify-end gap-2">
        <Button asChild>
          <Link href="/profile">Ir a profile</Link>
        </Button>
        <Button asChild>
          <Link href="/admin/users">Ir a usuarios</Link>
        </Button>
      </div>
      <ProductList data={data} title="Mi lista" limit={4} />
    </div>
  );
}
