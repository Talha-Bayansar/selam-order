import { createFileRoute } from '@tanstack/react-router'
import { requireAuth } from '@/features/auth/server/auth.server'
import { useProducts } from '@/features/products/hooks/use-products'
import { useDeleteProduct } from '@/features/products/hooks/use-delete-product'
import { ProductModal } from '@/features/products/components/product-modal'
import { ProductItem } from '@/features/products/components/product-item'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { PageHeader } from '@/components/page-header'
import { SearchInput } from '@/components/search-input'
import { DeleteConfirmationDialog } from '@/components/delete-confirmation-dialog'
import { Plus, PackageX } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '@/features/products/types'

export const Route = createFileRoute('/dashboard/products/')({
  component: RouteComponent,
  beforeLoad: async () => {
    await requireAuth()
  },
})

function RouteComponent() {
  const { data: products, isLoading } = useProducts()
  const deleteProduct = useDeleteProduct()
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  const filteredProducts = products?.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleDeleteClick = (product: Product) => {
    setDeletingProduct(product)
  }

  const confirmDelete = async () => {
    if (deletingProduct) {
      await deleteProduct.mutateAsync({ productId: deletingProduct.id })
      setDeletingProduct(null)
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setEditingProduct(null)
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl min-h-[calc(100vh-4rem)] pb-20">
      <PageHeader title="Products" description="Manage your product catalog">
        <Button
          onClick={() => setIsModalOpen(true)}
          size="sm"
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Product</span>
        </Button>
      </PageHeader>

      <div className="mb-6 sticky top-0 bg-background z-10 py-2 -mx-4 px-4 shadow-sm md:shadow-none md:static md:p-0 md:bg-transparent">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search products..."
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12 text-muted-foreground">
          <Spinner className="h-8 w-8 mr-2" />
          <span>Loading products...</span>
        </div>
      ) : filteredProducts?.length === 0 ? (
        <Empty>
          <EmptyMedia className="text-muted-foreground">
            <PackageX className="h-10 w-10" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>No products found</EmptyTitle>
            <EmptyDescription>
              {searchQuery
                ? `No products matching "${searchQuery}" were found.`
                : "You haven't created any products yet."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => setIsModalOpen(true)}>
              Create your first product
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts?.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}

      <ProductModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        product={editingProduct}
        onSuccess={() => {
          // Query invalidation handles the refresh
        }}
      />

      {deletingProduct && (
        <DeleteConfirmationDialog
          isOpen={true}
          title="Delete Product?"
          description={`This will permanently delete "${deletingProduct.name}". This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingProduct(null)}
          isPending={deleteProduct.isPending}
        />
      )}
    </div>
  )
}
